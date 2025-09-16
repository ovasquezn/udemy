import {describe, test, expect} from 'vitest';
import { render, screen} from '@testing-library/react';
import { MyApp } from './MyApp';

describe('MyApp', () => {
    test('should render firstName and lastName', () => {
        render(<MyApp />);
    });
});