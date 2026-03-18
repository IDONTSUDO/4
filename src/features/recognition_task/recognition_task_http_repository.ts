
import { Result } from "../../core/helper/result";
import { HttpMethod, HttpRepository } from "../../core/repository/http_repository";
import { RecognitionTaskModel } from "./recognition_task_model";

export class RecognitionTaskHttpRepository extends HttpRepository {
  taskIsBloc = (taskId: number, userId: number) => this._jsonRequest(HttpMethod.POST, `/bloc/task/`, { taskId, userId })
  isItPosibleToPassTheExam = async (idCategory: string, userId: number) => this._jsonRequest<{ examIsPosible: boolean }>(HttpMethod.POST, '/is/it/possible/to/pass/the/exam/', { idCategory, userId: userId })
  getTask = async (param: string, type: string, userId: number, isNeedNextTask: boolean = false) => (await this._jsonRequest<{ value: RecognitionTaskModel }>(HttpMethod.POST, '/get/recognition/task', { id: Number(param), type, userId, isNeedNextTask })).map((el) => Result.ok(el.value))
}