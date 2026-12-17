/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | 'home'
  | 'services'
  | 'packages'
  | 'projects'
  | 'about'
  | 'contact'
  | 'how-coastmark-can-help';

export function getPageFromHash(hash: string): PageId {
  switch (hash.toLowerCase()) {
    case '#services':
      return 'services';
    case '#packages':
      return 'packages';
    case '#projects':
      return 'projects';
    case '#welcome':
    case '#about-us':
    case '#about':
      return 'about';
    case '#contact':
      return 'contact';
    case '#how-coastmark-can-help':
      return 'how-coastmark-can-help';
    default:
      return 'home';
  }
}
