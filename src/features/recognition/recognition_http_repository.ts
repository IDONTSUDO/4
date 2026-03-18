import { HttpMethod, HttpRepository } from "../../core/repository/http_repository";

export class RecognitionHttpRepository extends HttpRepository {
    getAllRecognition = () => this._jsonRequest(HttpMethod.GET, '/get/all/recognition')
}
