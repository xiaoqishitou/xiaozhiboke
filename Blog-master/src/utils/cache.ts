/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-03-24 11:10:20
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 09:23:28
 * @FilePath: \BLOG\src\utils\cache.js
 */

export const session = {
  prefix: '__SESSION__',
  /**
   * @description: 获取指定的本地存储
   * @param {string} key 获取的key值
   * @returns 返回获取到的数据
   */
  get(key: string): any | null {
    const item = sessionStorage.getItem(this.prefix + key);
    return item ? JSON.parse(item).value : null;
  },

  /**
   * @description: 设置本地存储
   * @param {string} key 设置的key
   * @param {*} value 设置的值
   */
  set(key: string, value: any): void {
    sessionStorage.setItem(this.prefix + key, JSON.stringify({ value }));
  },

  /**
   * @description: 删除本地存储的指定项
   * @param {string} key 删除的key
   */
  remove(key: string): void {
    sessionStorage.removeItem(this.prefix + key);
  },

  /**
   * @description: 清空本地存储
   */
  clear(): void {
    sessionStorage.clear();
  }
};

export const local = {
  prefix: '__LOCAL__',
  /**
   * @description: 获取指定的本地存储
   * @param {string} key 获取的key值
   * @returns 返回获取到的数据
   */
  get(key: string): any | null {
    const item = localStorage.getItem(this.prefix + key);
    return item ? JSON.parse(item).value : null;
  },

  /**
   * @description: 设置本地存储
   * @param {string} key 设置的key
   * @param {*} value 设置的值
   */
  set(key: string, value: any): void {
    localStorage.setItem(this.prefix + key, JSON.stringify({ value }));
  },

  /**
   * @description: 删除本地存储的指定项
   * @param {string} key 删除的key
   */
  remove(key: string): void {
    localStorage.removeItem(this.prefix + key);
  },

  /**
   * @description: 清空本地存储
   */
  clear(): void {
    localStorage.clear();
  }
};

export default { session, local };
