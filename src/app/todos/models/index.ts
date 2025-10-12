export interface Todo {
  id: string;
  title: string;
  addedDate: string;
  order: number;
}

export interface Task {
  description: string;
  title: string;
  status: number;
  priority: number;
  startDate: string;
  deadline: string;
  id: string;
  todoListId: string;
  order: number;
  addedDate: string;
}

export interface TaskResponse {
  items: Task[];
  totalCount: number;
  error: string;
}

export type PickPartial<T, K extends keyof T = never> = Partial<Omit<T, K>> & Pick<Required<T>, K>;

export enum StatusChecked {
  NOT_COMPLETED = 0,
  COMPLETED = 1,
}

export enum FilterMode {
  ALL = 'All',
  COMPLETED = 'Completed',
  NOT_COMPLETED = 'Not completed',
}
