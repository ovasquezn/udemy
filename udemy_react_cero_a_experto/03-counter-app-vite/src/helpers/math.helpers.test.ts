import {describe, expect, test} from 'vitest'
import { add, substract} from './math.helper'

describe('add', () => {
    test('Should add two numbers', () => {
        const result = add(1,1)
        expect(result).toBe(2);
    }) 
    test('Should add two negative numbers', () => {
    const a = -2
    const b = -1
    const result = add(a,b)
    expect(result).toBe(a+b);
}) 
} )

describe('substract', () => {
    test('Should substract two numbers', () => {
        const result = substract(1,1)
        expect(result).toBe(0);
    }) 
    test('Should substract two negative numbers', () => {
    const a = -2
    const b = -1
    const result = substract(a,b)
    expect(result).toBe(a-b);
}) 
} )