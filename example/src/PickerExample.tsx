import * as React from 'react';
import {Text, View, StyleSheet, Button, Platform} from 'react-native';
import {Picker} from '@react-native-picker/picker';

const Item: any = Picker.Item;

export function BasicPickerExample() {
  const [value, setValue] = React.useState('key1');
  return (
    <Picker
      testID="basic-picker"
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      accessibilityLabel="Basic Picker Accessibility Label"
    >
      <Item label="hello" value="key0" />
      <Item label="world" value="key1" />
    </Picker>
  );
}

function StyledPickerExample() {
  const [value, setValue] = React.useState('key1');
  return (
    <Picker
      testID="styled-picker"
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      accessibilityLabel="Styled Picker Accessibility Label"
    >
      <Item
        label="Sin"
        value="key0"
        style={{backgroundColor: 'cyan', color: 'red'}}
      />
      <Item
        label="Cos"
        value="key1"
        color="green"
        style={{backgroundColor: 'cyan', fontSize: 36}}
      />
      <Item
        label="Tan"
        value="key2"
        style={{backgroundColor: 'blue', fontFamily: 'serif', color: 'white'}}
      />
    </Picker>
  );
}

function DisabledPickerExample() {
  const [value] = React.useState('key1');

  return (
    <Picker enabled={false} selectedValue={value}>
      <Item label="hello" value="key0" />
      <Item label="world" value="key1" />
    </Picker>
  );
}

function DisabledSpecificPickerExample() {
  const [value] = React.useState('key1');

  return (
    <Picker selectedValue={value}>
      <Item label="hello" value="key0" enabled={true} />
      <Item label="world" value="key1" />
      <Item label="disabled" value="key2" enabled={false} />
    </Picker>
  );
}

function DropdownPickerExample() {
  const [value, setValue] = React.useState('key1');

  return (
    <Picker
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      mode="dropdown"
    >
      <Item label="hello" value="key0" />
      <Item label="world" value="key1" />
    </Picker>
  );
}

function DropdownMultilinePickerExample() {
  const [value, setValue] = React.useState('key1');

  return (
    <Picker
      numberOfLines={5}
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      mode="dropdown"
    >
      <Item
        label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam"
        value="key0"
      />
      <Item
        label="quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
        value="key1"
      />
    </Picker>
  );
}

function PromptPickerExample() {
  const [value, setValue] = React.useState('key1');
  return (
    <Picker
      mode="dialog"
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      prompt="Pick one, just one"
    >
      <Item label="hello" value="key0" />
      <Item label="world" value="key1" />
    </Picker>
  );
}

function PromptMultilinePickerExample() {
  const [value, setValue] = React.useState('key1');
  return (
    <Picker
      mode="dialog"
      numberOfLines={5}
      selectedValue={value}
      onValueChange={(v) => setValue(v)}
      prompt="Pick one, just one"
    >
      <Item
        label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam"
        value="key0"
      />
      <Item
        label="quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
        value="key1"
      />
    </Picker>
  );
}

function CustomDropdownArrowColorPickerExample() {
  return (
    <View>
      <Picker dropdownIconColor="red" dropdownIconRippleColor="purple">
        <Item label="hello" value="key0" />
        <Item label="world" value="key1" />
      </Picker>
    </View>
  );
}

function FontScalingPickerExample() {
  const [value, setValue] = React.useState('key1');
  return (
    <View>
      <Text>Follows the system font size:</Text>
      <Picker selectedValue={value} onValueChange={(v) => setValue(v)}>
        <Item label="hello" value="key0" />
        <Item label="world" value="key1" />
      </Picker>
      <Text>Ignores the system font size:</Text>
      <Picker
        selectedValue={value}
        onValueChange={(v) => setValue(v)}
        allowFontScaling={false}
      >
        <Item label="hello" value="key0" />
        <Item label="world" value="key1" />
      </Picker>
    </View>
  );
}

function NoListenerPickerExample() {
  return (
    <View>
      <Picker>
        <Item label="hello" value="key0" />
        <Item label="world" value="key1" />
      </Picker>
      <Text>
        Cannot change the value of this picker because it doesn't update
        selectedValue.
      </Text>
    </View>
  );
}

function ThemeVariantOverridePickerExample() {
  const [themeVariantValue, setThemeVariantValue] = React.useState('dark');
  const isDarkMode = themeVariantValue === 'dark';

  const handleSelect = ({nativeEvent: {newValue}}) =>
    setThemeVariantValue(newValue);

  return (
    <View style={{backgroundColor: isDarkMode ? 'black' : 'transparent'}}>
      <Picker
        selectedValue={themeVariantValue}
        selectedColor={'white'}
        themeVariant={themeVariantValue}
        onChange={handleSelect}
      >
        <Item
          color={isDarkMode ? 'white' : 'black'}
          label="Dark mode"
          value="dark"
        />
        <Item
          color={isDarkMode ? 'white' : 'black'}
          label="Light mode"
          value="light"
        />
      </Picker>
    </View>
  );
}

function ColorPickerExample() {
  const [value, setValue] = React.useState('red');
  const [isFocused, setIsFocused] = React.useState(false);
  const [isSecondFocused, setIsSecondFocused] = React.useState(false);
  const pickerRef = React.useRef(null);

  return (
    <>
      <Button
        onPress={() => {
          pickerRef.current?.focus?.();
        }}
        title="Focus"
      />
      <Text>{`Is input opened: ${isFocused ? 'YES' : 'NO'}`}</Text>
      <Picker
        ref={pickerRef}
        style={styles.container}
        selectedValue={value}
        onBlur={() => {
          setIsFocused(false);
        }}
        onFocus={() => {
          setIsFocused(true);
        }}
        onValueChange={(v) => setValue(v)}
        mode="dropdown"
      >
        <Item label="red" color="red" style={{color: 'red'}} value="red" />
        <Item
          label="green"
          color="green"
          style={{color: 'green', backgroundColor: 'red'}}
          value="green"
        />
        <Item
          label="blue"
          color="blue"
          style={{color: 'blue', backgroundColor: 'green'}}
          value="blue"
        />
      </Picker>
      <Text>{`Is input opened: ${isSecondFocused ? 'YES' : 'NO'}`}</Text>
      <Picker
        style={{color: value, backgroundColor: 'gray'}}
        selectedValue={value}
        onBlur={() => {
          setIsSecondFocused(false);
        }}
        onFocus={() => {
          setIsSecondFocused(true);
        }}
        onValueChange={(v) => setValue(v)}
        mode="dialog"
      >
        <Item label="red" color="red" value="red" />
        <Item label="green" color="green" value="green" />
        <Item label="blue" color="blue" value="blue" />
      </Picker>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    color: 'white',
    backgroundColor: '#333',
  },
});

export const title = '<Picker>';
export const description =
  'Provides multiple options to choose from, using either a dropdown menu or a dialog.';
export const examples = [
  {
    title: 'Basic Picker',
    render: BasicPickerExample,
  },
  {
    title: 'Styled Picker',
    render: StyledPickerExample,
  },
  {
    title: 'Picker with overrided theme variant',
    render: ThemeVariantOverridePickerExample,
  },
  {
    title: 'Disabled Picker',
    render: DisabledPickerExample,
  },
  {
    title: 'Disabled Specific Picker',
    render: DisabledSpecificPickerExample,
  },
  {
    title: 'Dropdown Picker',
    render: DropdownPickerExample,
  },
  {
    title: 'Multiline Dropdown Picker',
    render: DropdownMultilinePickerExample,
  },
  {
    title: 'Picker with prompt message',
    render: PromptPickerExample,
  },
  {
    title: 'Multiline Picker with prompt message',
    render: PromptMultilinePickerExample,
  },
  {
    title: 'Picker with no listener',
    render: NoListenerPickerExample,
  },
  {
    title: 'Colorful pickers',
    render: ColorPickerExample,
  },
  {
    title: 'Picker with changed color of arrow',
    render: CustomDropdownArrowColorPickerExample,
  },
  // Item labels only follow the system font size on Android.
  ...(Platform.OS === 'android'
    ? [
        {
          title: 'Picker without font scaling',
          render: FontScalingPickerExample,
        },
      ]
    : []),
];
