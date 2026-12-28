/**
 * Copyright (c) Nicolas Gallagher.
 *
 * @flow
 *
 */

import * as React from 'react';
import {unstable_createElement} from 'react-native-web';
import {forwardRef} from 'react';
import type {ViewProps} from 'react-native-web/src/exports/View/types';
import type {GenericStyleProp} from 'react-native-web/src/types';
import type {TextStyle} from 'react-native-web/src/exports/Text/types';
import PickerItem from './PickerItem';

type PickerProps = {
  ...ViewProps,
  children?: typeof PickerItem | Array<typeof PickerItem>,
  enabled?: boolean,
  onValueChange?: (number | string, number) => void,
  selectedValue?: number | string,
  /**
   * dropdownIconColor
   * Not used for Web.
   */
  dropdownIconColor?: string,
  /**
   * allowFontScaling
   * Not used for Web.
   */
  allowFontScaling?: boolean,
  /* compat */
  itemStyle?: GenericStyleProp<TextStyle>,
  mode?: string,
  prompt?: string,
};

const Select = forwardRef((props: $FlowFixMe, forwardedRef: $FlowFixMe) =>
  unstable_createElement('select', {
    ...props,
    ref: forwardedRef,
  }),
);

const Picker: React.ComponentType<{
  ...PickerProps,
  ref?: React.RefSetter<mixed>,
}> = forwardRef<PickerProps, $FlowFixMe>((props, forwardedRef) => {
  const {
    children,
    enabled,
    onValueChange,
    selectedValue,
    itemStyle,
    mode,
    prompt,
    dropdownIconColor,
    allowFontScaling,
    ...other
  } = props;

  const handleChange = React.useCallback<any>(
    (e: Object) => {
      const {selectedIndex, value} = e.target;
      if (onValueChange) {
        // The DOM value is always a string, so report the item's own value.
        // Options nested in a fragment or another component don't line up with
        // `children`; keep the DOM value then.
        const items = React.Children.toArray<$FlowFixMe>(children);
        const itemValue = items.every((item) => item.type === PickerItem)
          ? items[selectedIndex]?.props.value
          : undefined;
        onValueChange(itemValue ?? value, selectedIndex);
      }
    },
    [onValueChange, children],
  );

  return (
    <Select
      disabled={enabled === false ? true : undefined}
      onChange={handleChange}
      ref={forwardedRef}
      value={selectedValue}
      {...other}>
      {children}
    </Select>
  );
});

// $FlowFixMe[prop-missing] Item is attached as a static.
Picker.Item = PickerItem;

export default Picker;
