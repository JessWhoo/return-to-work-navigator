import { lazy } from 'react';

const modules = import.meta.glob('../pages/*.jsx');
export function lazyPage(name) {
  return lazy(/** @type {() => Promise<{ default: import('react').ComponentType<any> }>} */ (modules[`../pages/${name}.jsx`]));
}