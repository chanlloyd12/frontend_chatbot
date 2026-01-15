import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';

@Injectable({ providedIn: 'root' })
export class ChatService {
    constructor(private http: HttpClient) { }

    sendMessage(message: string, history: any[] = []) {
        return this.http.post<any>(`${environment.apiUrl}/accounts/chat`, { message, history });
    }
}