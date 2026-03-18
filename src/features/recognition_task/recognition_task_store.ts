import { NavigateFunction } from "react-router-dom";
import { FormState } from "../../core/store/base_store";
import { RecognitionTaskHttpRepository } from "./recognition_task_http_repository";
import { AuthorizationLocalStorageRepository } from "../authorization/authorization_repository";
import makeAutoObservable from "mobx-store-inheritance";
import { RecognitionTaskModel } from "./recognition_task_model";
import { message } from "antd";
import { RecognitionTaskPath } from "./recognition_task";
import { RecognitionTaskLocalStorageRepository, S } from "./recognition_task_local_storage_repository";
function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear() % 100).padStart(2, '0');
  return `${day}.${month}.${year}`;
}
export class RecognitionTaskStore extends FormState<RecognitionTaskModel> {
  recognitionTaskHttpRepository = new RecognitionTaskHttpRepository();
  recognitionTaskLocalStorageRepository = new RecognitionTaskLocalStorageRepository();
  authorizationLocalStorageRepository = new AuthorizationLocalStorageRepository();

  type: string = '';
  idCategory: string = '';
  viewModel: RecognitionTaskModel;
  count?: number;
  needCount = 5;
  testIndicator = { date: formatDate(new Date()), taskId: this.idCategory, count: 1 };
  constructor() {
    super();
    makeAutoObservable(this);
  }
  testIsNotOk = async () => {
    this.authorizationLocalStorageRepository.getUser().map(async (user) => {
      await this.recognitionTaskHttpRepository.taskIsBloc(Number(this.type), user.id);
      this.recognitionTaskLocalStorageRepository.addTaskData({ date: formatDate(new Date()), taskId: this.idCategory, count: 0, isError: true })
    })
  }
  testIsOk = () => {
    this.recognitionTaskLocalStorageRepository.addTaskData({ date: formatDate(new Date()), taskId: this.idCategory, count: 1, isError: false })
  }
  onClickExam = (): void => {
    this.authorizationLocalStorageRepository.getUser().map(async (user) => {
      (await this.recognitionTaskHttpRepository.isItPosibleToPassTheExam(this.idCategory, user.id,)).map(async (examIsPosible) => {
        if (examIsPosible.examIsPosible === false) {
          this.type = 'экзамен';
          this.navigate?.(RecognitionTaskPath + String(this.idCategory + '/exam'));
          this.isLoading = true;
          (await this.recognitionTaskHttpRepository.getTask(this.idCategory, this.type, user.id)).map((el) => {
            this.loadClassInstance(RecognitionTaskModel, el)
          })
          this.isLoading = false;
        } else {
          message.error('Сегодня вы уже попробывали, попрбуйте сдать экзамен завтра')
          return;
        }
      })

    })
  }
  init = async (navigate?: NavigateFunction) => {
    super.init();
    this.recognitionTaskLocalStorageRepository.getTaskData().map((statistic) => {
      statistic.rFind<S>((element) => element.taskId === this.idCategory && element.date === formatDate(new Date())).map((el) => {
        if (el.isError === false) {
          this.count = el.count;
        }
        if (el.isError) {

        }
      });
    })
  }
  initParam = async (param: string, type: string) => {
    this.idCategory = param;
    if (type === 'train') {
      this.type = 'тест';
    } else {
      this.type = 'экзамен';
    }
    this.isLoading = true;
    this.authorizationLocalStorageRepository.getUser().map(async (user) => {

      (await this.recognitionTaskHttpRepository.getTask(param, this.type, user.id)).map((el) => {
        this.loadClassInstance(RecognitionTaskModel, el)
      })
      this.isLoading = false;
    })
  }
  onClickNextTask = (): void => {
    this.isLoading = true;
    this.authorizationLocalStorageRepository.getUser().map(async (user) => {

      (await this.recognitionTaskHttpRepository.getTask(this.idCategory, this.type, user.id, true)).map((el) => {
        this.loadClassInstance(RecognitionTaskModel, el)
      })
      this.isLoading = false;
    })
  }
}
