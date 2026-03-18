import "reflect-metadata";
import "antd/dist/antd.min.css";

import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./core/routers/routers";
import { extensions } from "./core/extensions/extensions";
import { AuthService } from "./core/service/auth_service";
import { configure } from "mobx";
import makeAutoObservable from "mobx-store-inheritance";
import { observer } from "mobx-react-lite";
import { useStore } from "./core/helper/use_store";
import { FormState } from "./core/store/base_store";
import { InputV2 } from "./core/ui/input/input_v2";

configure({
  enforceActions: "never",
});
 

extensions();
createRoot(document.getElementById("root")!).render(
  <>
    <RouterProvider router={router} />
  </>
);
