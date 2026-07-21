import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useCounter } from "./useCounter";


describe('useCounter', () => {
    test('shoul initialize with deafault value', () => {
        const { result } = renderHook(() => useCounter());

        expect(result.current.counter).toBe(10);
    });

    test('shoul initialize with value 20', () => {
        const initialValue = 20;
        const { result } = renderHook(() => useCounter(initialValue));

        expect(result.current.counter).toBe(initialValue);
    });

    test('shoul increment counter when handleAdd is called', () => {
        const { result } = renderHook(() => useCounter());

        act(() => {
            result.current.handeAdd();
        })
        // cada modificación de estado debe ir independiente

        expect(result.current.counter).toBe(11);//sactualizaciones de estado en un add
    });

    test('shoul substract counter when handeSubstract is called', () => {
        const { result } = renderHook(() => useCounter());

        act(() => {
            result.current.handeSubstract();
        })

        expect(result.current.counter).toBe(9);
    });

    test('shoul reset counter when handeReset is called', () => {
        const { result } = renderHook(() => useCounter());

        act(() => {
            result.current.handeReset();
        })

        expect(result.current.counter).toBe(10);
    });
});