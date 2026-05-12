/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-24 11:07:27
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-10 15:47:56
 * @FilePath: \BLOG\src\utils\auth.js
 */

import Cookies from 'js-cookie';

const TokenKey = '__TOKEN__';

export function getToken(): string | undefined {
  return Cookies.get(TokenKey);
}

export function setToken(token: string): void {
  Cookies.set(TokenKey, token);
}

export function removeToken(): void {
  Cookies.remove(TokenKey);
}
