import { observer } from "mobx-react-lite";
import { useStore } from "../../core/helper/use_store";
import { CashBoxStore } from "./cash_box_store";
import { ModalV2 } from "../../core/ui/modal/modal";
import { Button } from "../../core/ui/button/Button";
import { InputV2 } from "../../core/ui/input/input_v2";

export const CashBoxPath = "/cash_box";
export const CashBox = observer(() => {
  const store = useStore(CashBoxStore);
  return (
    <>
      <Button onClick={() => store.modalShow()} text="Новый заказ"></Button>
      <ModalV2
        isOpen={store.isModalOpen}
        onClose={() => store.modalCancel()}
        children={
          <>
            <InputV2
              label="Имя продукта"
              onChange={(text) => store.updateFindProductText(text)}
            />
            <Button
              onClick={() => store.findProduct()}
              text="Поиск продукта"
            ></Button>
            {store.findProducts.map((el) => {
              return (
                <>
                  <div style={{ display: "flex" }}>
                    <div>Продукт</div>
                    <div>{el.name}</div>
                  </div>
                  <div>
                    <InputV2 label="Количество к продаже"></InputV2>
                  </div>
                  <Button
                    onClick={() => store.findProduct()}
                    text="Ок"
                  ></Button>
                </>
              );
            })}
          </>
        }
      ></ModalV2>
    </>
  );
});
