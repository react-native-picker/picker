import * as React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import Picker from '../Picker.web';

jest.mock('react-native-web', () => ({
  unstable_createElement: (type, props) =>
    require('react').createElement(type, props),
}));

// Render the picker and select the option at `index`, like the browser does:
// the DOM only knows the option's value as a string.
function selectOption(index, children, onValueChange) {
  let renderer;
  ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <Picker onValueChange={onValueChange}>{children}</Picker>,
    );
  });
  const {value, label} = renderer.root.findAllByType('option')[index].props;
  const target = {selectedIndex: index, value: String(value ?? label)};
  ReactTestRenderer.act(() => {
    renderer.root.findByType('select').props.onChange({target});
  });
}

describe('Picker on web', () => {
  it('passes the item value with its original type to onValueChange', () => {
    const onValueChange = jest.fn();
    const items = [
      <Picker.Item key="zero" label="Zero" value={0} />,
      null,
      <Picker.Item key="one" label="One" value="1" />,
    ];
    selectOption(0, items, onValueChange);
    expect(onValueChange).toHaveBeenLastCalledWith(0, 0);
    selectOption(1, items, onValueChange);
    expect(onValueChange).toHaveBeenLastCalledWith('1', 1);
  });

  it('passes the same object when the item value is an object', () => {
    const onValueChange = jest.fn();
    const value = {id: 1};
    selectOption(0, <Picker.Item label="A" value={value} />, onValueChange);
    expect(onValueChange.mock.calls[0][0]).toBe(value);
  });

  it('passes the DOM value when the item has no value', () => {
    const onValueChange = jest.fn();
    selectOption(0, <Picker.Item label="None" />, onValueChange);
    expect(onValueChange).toHaveBeenCalledWith('None', 0);
  });

  it('never passes the value of another item when items are nested', () => {
    const onValueChange = jest.fn();
    const items = [
      <React.Fragment key="nested">
        <Picker.Item label="One" value={1} />
        <Picker.Item label="Two" value={2} />
      </React.Fragment>,
      <Picker.Item key="three" label="Three" value={3} />,
    ];
    selectOption(1, items, onValueChange);
    expect(onValueChange).toHaveBeenLastCalledWith('2', 1);
    selectOption(2, items, onValueChange);
    expect(onValueChange).toHaveBeenLastCalledWith('3', 2);
  });

  it('does not throw without onValueChange', () => {
    expect(() =>
      selectOption(0, <Picker.Item label="One" value={1} />),
    ).not.toThrow();
  });
});
