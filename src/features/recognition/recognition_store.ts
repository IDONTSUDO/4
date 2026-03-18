import makeAutoObservable from "mobx-store-inheritance";
import { FormState } from "../../core/store/base_store";
import { RecognitionCategory, RecognitionModel } from "./recognition_model";
import { NavigateFunction } from "react-router-dom";
import { RecognitionHttpRepository } from "./recognition_http_repository";

export class RecognitionStore extends FormState<RecognitionModel> {
  viewModel: RecognitionModel = new RecognitionModel();
  recognitionHttpRepository = new RecognitionHttpRepository();
  recognitions: RecognitionCategory[]
  recognitionModels: RecognitionModel[] = [];
  constructor() {
    super();
    makeAutoObservable(this);
  }
  init = async (navigate?: NavigateFunction) => {
    super.init(navigate);
    await this.mapOk('recognitions', this.recognitionHttpRepository.getAllRecognition());

    const recognitionModels: RecognitionModel[] = [];

    this.recognitions.forEach((el) => {
      recognitionModels.rFind<RecognitionModel>((element) => el.comonCategory === element.name).fold((recognitionCategory) => {
        recognitionCategory.topics.push({ name: el.subCategory, didYouPassTheTest: false, id: el.id })
      }, () => {
        const recognitionModel = new RecognitionModel(el.comonCategory);

        recognitionModel.topics.push({ name: el.subCategory, didYouPassTheTest: false, id: el.id })
        recognitionModels.push(recognitionModel);
      });
    })
    this.recognitionModels = recognitionModels;
  }
  getPercentAllTypesUsage = (): string => {
    const statisticTypeData = this.recognitionModels.map((el) => el.usagePercent());
    const result =
      statisticTypeData.reduce((acc, el) => {
        return acc + el;
      }, 0) / statisticTypeData.length;
    if (result === 0) {
      return "0%";
    }
    return result.toFixed(2) + '%';
  };
}
