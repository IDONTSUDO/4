import { IsString, IsNumber, IsOptional } from "class-validator";

import { NavigateFunction } from "react-router-dom";
import { ValidationModel } from "../../core/model/validation_model";
import { FormState } from "../../core/store/base_store";
import { StorageLocalRepository } from "./storage_repository";
import makeAutoObservable from "mobx-store-inheritance";

function generateId(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < length; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}



export class Product extends ValidationModel {
    constructor() {
        super()
        this.id = generateId(12);
    }
    id: string;
    // имя
    @IsString({ message: "Поле имя явялется обязательным" })
    name: string;
    // цена
    @IsOptional()
    @IsNumber(
        {},
        { message: "Поле цена является обязательным и должно быть числом" },
    )
    cost?: number;
    // себестоимость
    @IsNumber(
        {},
        {
            message: "Поле себестоимость является обязательным и должно быть числом",
        },
    )
    costPrice: number;
    // колличество
    @IsNumber(
        {},
        {
            message: "Поле колличество является обязательным и должно быть числом",
        },
    )
    count: number;
    // единица измерения
    @IsString({ message: "Поле единица измерения явялется обязательным" })
    unitOfMeasurement: string = 'килограммы';
}
export class StorageStore extends FormState<Product> {
    saveNewProduct = (): void => {
        if (this.products === undefined) {
            this.products = [];
        }
        this.products?.push(this.viewModel);
        this.storageLocalRepository.addNewProduct(this.viewModel);
    };
    storageLocalRepository = new StorageLocalRepository();
    viewModel: Product = new Product();
    products?: Product[];
    loading = true;
    constructor() {
        super();
        makeAutoObservable(this);
    }
    init = async (_?: NavigateFunction) => {
        this.storageLocalRepository.getAllProducts().map((el) => {
            this.products = el;
            this.loading = false;
        });
    };
}