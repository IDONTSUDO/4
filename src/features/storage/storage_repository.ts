import { message } from "antd";
import { LocalStorageRepository } from "../../core/repository/local_storage_repository";
import { Product } from "./storage_store";
import { Result } from "../../core/helper/result";

export class StorageLocalRepository extends LocalStorageRepository {
    addNewProduct = async (product: Product) => {
        (await product.valid<Product>()).fold(
            () => {
                this._getItem<string>("product").fold(
                    (json) => {
                        const products = JSON.parse(json) as Product[];
                        products.push(product);
                        this._setItem("product", JSON.stringify(products));
                    },
                    (_) => {
                        this._setItem("product", JSON.stringify([product]));
                    },
                );
            },
            (error) => {
                message.error(error);
            },
        );
    };
    getAllProducts = () =>
        this._getItem<string>("product").fold(
            (json) => {
                const products = JSON.parse(json) as Product[];
                return Result.ok(products);
            },
            (_) => {
                return Result.ok([]);
            },
        );
}