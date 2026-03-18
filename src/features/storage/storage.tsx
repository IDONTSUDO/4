import { observer } from "mobx-react-lite";
import { useStore } from "../../core/helper/use_store";
import { InputV2 } from "../../core/ui/input/input_v2";
import { ModalV2 } from "../../core/ui/modal/modal";
import { SelectV2 } from "../../core/ui/select/select";
import { StorageStore } from "./storage_store";
import { Button } from "../../core/ui/button/Button";
export const StoragePath = "/storage";
export const StoragePage = observer(() => {
  const store = useStore(StorageStore);

  return (
    <>
      {store.loading ? (
        <></>
      ) : (
        <>
          <div style={{ margin: 20 }}>
            всего позиций: {store.products?.length}
          </div>
          {store.products?.map((el, i) => {
            return (
              <div style={{ border: "1px solid", margin: 20, padding: 10 }}>
                <div>номер: {i + 1}</div>
                <div>имя: {el.name}</div>

                <div>себестоимость: {el.costPrice}</div>
                <div>колличество: {el.count}</div>
                <div>единица измерения: {el.unitOfMeasurement}</div>
              </div>
            );
          })}
        </>
      )}
      <Button onClick={() => store.modalShow()} text="Новый продукт"></Button>
      <ModalV2
        isOpen={store.isModalOpen}
        onClose={() => store.modalCancel()}
        children={
          <>
            <InputV2
              label="Имя"
              onChange={(text) => store.updateForm({ name: text })}
            />
            <InputV2
              label="Себестоимость"
              onChange={(text) => store.updateForm({ costPrice: Number(text) })}
            />{" "}
            <InputV2
              label="Колличество"
              onChange={(text) => store.updateForm({ count: Number(text) })}
            />
            <SelectV2
              options={["штуки", "килограммы"].map((el) => {
                return {
                  value: el,
                  label: el,
                };
              })}
              value={"штуки"}
              onChange={(text) => store.updateForm({ unitOfMeasurement: text })}
            />
            <Button text="Сохранить" onClick={() => store.saveNewProduct()} />
          </>
        }
      ></ModalV2>
    </>
  );
});
