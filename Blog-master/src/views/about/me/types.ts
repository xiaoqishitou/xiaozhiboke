/*
 * @Author: snows_l snows_l@163.com
 * @Date: 2026-02-09 09:36:28
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2026-02-09 15:07:15
 * @FilePath: \BLOG\src\views\about\me\types.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export interface TableColumnType {
  prop: string;
  label: string;
  w?: string;
  widht?: string;
}

export interface VisitItem {
  ip: string;
  city: string;
  os: string;
  browser?: string;
  create_time?: string;
}
export interface SkillItem {
  text: string;
  color: string;
  url: string;
  img?: string;
  textIcon?: string;
}

export interface State {
  avatar: string;
  leftSayings: string[];
  rightSayings: string[];
  skillList: SkillItem[];
  visitList: VisitItem[];
  visitColumns: TableColumnType[];
  visitLoading: boolean;
  blogVisitTotal: {
    today: number;
    yeasterday: number;
    currentMonth: number;
    sum: number;
  };
  monthTotalVisityDate: string;
  visitType: string;
  visitTypes: { key: string; title: string }[];
  blogVisitLoading: boolean;
  defaultHobbyList: { img: string; name: string }[];
  hobbyList: { img: string; name: string }[];
  labelList: string[];
  isDark: boolean;
}