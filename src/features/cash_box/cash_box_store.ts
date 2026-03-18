import makeAutoObservable from "mobx-store-inheritance"
import { FormState } from "../../core/store/base_store"
import { Product } from "../storage/storage_store"
import { CashBoxLocalRepository } from "./cash_box_repository"
import { message } from "antd"
import { StorageLocalRepository } from "../storage/storage_repository"
import { NavigateFunction } from "react-router-dom"

export class Transaction {
    date = new Date()
    products: Product[]
    //общая цена продажи
    salesPrice: number
    //общая себестоимость всех продуктов
    totalCostPrice: number
}
export class CashBoxStore extends FormState<Transaction> {

    findProduct = (): void => {
        if (this.findProductText === '') {
            message.error('введите данные для поиска');
            return;
        }
        this.findProducts = this.fullTextSearch(this.products, this.findProductText);
    }

    fullTextSearch = (products: Product[], query: string): Product[] => {
        const lowerQuery = query.toLowerCase().trim();

        return products.filter((product) => {
            const searchableString = [
                product.name,
                product.unitOfMeasurement,
            ]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();

            return searchableString.includes(lowerQuery);
        });
    }

    updateFindProductText = (text: string): void => {
        this.findProductText = text
    }
    init = async (navigate?: NavigateFunction): Promise<any> => {
        this.storageLocalRepository.getAllProducts().map((el) => {
            this.products = el

        })
    }
    storageLocalRepository = new StorageLocalRepository()
    findProductText = ''
    viewModel: Transaction = new Transaction()
    cashBoxLocalRepository = new CashBoxLocalRepository();
    products: Product[] = [];
    findProducts: Product[] = [];
    constructor() {
        super()
        makeAutoObservable(this)
    }
}




