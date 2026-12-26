import React from 'react';
import type { TextStyle } from 'react-native';

/*** Provides the enclosing heading typography to Text segments rendered inside a Heading. */
export const HeadingSegmentContext = React.createContext<null | TextStyle>(null);
