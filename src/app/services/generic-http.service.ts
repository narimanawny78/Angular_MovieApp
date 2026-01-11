import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class GenericHttpService {
  baseUrl: string = 'https://api.themoviedb.org/3';
  private apiKey = environment.token;
  constructor(private httpClient: HttpClient) { }

  // httpGet(url:string) {
  //  return this.httpClient.get(`${this.baseUrl}/${url}`,
  //  {  headers: {
  //   'Authorization': `Bearer ${environment.token}`
  //  }}
  //  );
  // }


  httpGet(url: string) : any {
  const params = new HttpParams().set('api_key', this.apiKey);
  // لو عايزة تضيفي language كمان (اختياري):
  // .set('language', 'en-US');

  return this.httpClient.get<any>(`${this.baseUrl}/${url}`, { params });
}
}
