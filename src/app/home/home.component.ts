import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { AccountService } from '@app/_services';
import { ChatService } from '@app/_services/chat.service';

@Component({ templateUrl: 'home.component.html' })
export class HomeComponent implements OnInit, AfterViewChecked {
    // The ! tells TS that Angular will handle the initialization
    @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

    account = this.accountService.accountValue;
    messages: { text: string, sender: 'user' | 'ai' }[] = [];
    userInput: string = '';
    isLoading: boolean = false;

    constructor(
        private accountService: AccountService,
        private chatService: ChatService
    ) { }

    ngOnInit() {
        this.messages.push({ text: "System ready. How can I assist you, " + this.account?.firstName + "?", sender: 'ai' });
    }

    ngAfterViewChecked() {        
        this.scrollToBottom();        
    } 

    scrollToBottom(): void {
        try {
            this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
        } catch(err) { }                 
    }

    sendChat() {
        if (!this.userInput.trim() || this.isLoading) return;
        
        const userMsg = this.userInput;
        this.messages.push({ text: userMsg, sender: 'user' });
        this.userInput = '';
        this.isLoading = true;

        this.chatService.sendMessage(userMsg).subscribe({
            next: (response) => {
                this.messages.push({ text: response.reply, sender: 'ai' });
                this.isLoading = false;
            },
            error: (err) => {
                console.error("Chat Error:", err);
                this.messages.push({ text: "Error: Could not reach Gemini.", sender: 'ai' });
                this.isLoading = false;
            }
        });
    }
}