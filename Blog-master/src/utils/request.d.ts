// declare module '@/utils/request' {
//   export function request(options: any): any;
//   // 根据实际情况添加更多的函数声明
// }

declare module '@/utils/request' {
  interface RequestOptions {
    url: string;
    method: 'get' | 'post' | 'put' | 'delete';
    params?: any;
    data?: any;
    [key: string]: any;
  }
  export function request(options: RequestOptions): Promise<any>;
  // 根据实际情况添加更多的函数声明
}
