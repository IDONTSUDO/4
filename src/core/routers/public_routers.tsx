import {
  AuthorizationScreen,
  AuthorizationScreenPath,
} from "../../features/authorization/authorization_screen";
import { CashBox, CashBoxPath } from "../../features/cash_box/cash_box";
import { StoragePage, StoragePath } from "../../features/storage/storage";
import {
  ViewOtherSolution,
  ViewOtherSolutionPath,
} from "../../features/view_other_solutions/view_other_solutions";

import type { IRouter } from "./routers";

export const publicRouters: IRouter[] = [
  { path: StoragePath, element: <StoragePage /> },
  { path: CashBoxPath, element: <CashBox /> },
];
