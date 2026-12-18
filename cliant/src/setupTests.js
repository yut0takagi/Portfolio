// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// react-router 7 は TextEncoder を使うが、react-scripts 5 の jest 27 の jsdom には無い
Object.assign(global, { TextEncoder, TextDecoder });

// jsdom には IntersectionObserver が無い。framer-motion の whileInView が使うので、何も通知しない代わりを置く
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
global.IntersectionObserver = IntersectionObserverStub;
