// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toBeInTheDocument();
import '@testing-library/jest-dom';

// Define global Jest types
declare global {
  namespace jest {
    interface Matchers<R> {
      toHaveBeenCalledWith(...args: any[]): R;
      toHaveBeenCalled(): R;
      toHaveBeenCalledTimes(expected: number): R;
      toBeInTheDocument(): R;
      toHaveAttribute(name: string, value?: string): R;
      toEqual(expected: any): R;
      toBe(expected: any): R;
      toBeNull(): R;
      toBeTruthy(): R;
    }

    function mock<T extends {}, K extends keyof T>(object: T, methodName: K): jest.Mock<any, any>;
    function fn(): jest.Mock<any, any>;
    function clearAllMocks(): void;
  }
}