import {
	CONNECTION_GUIDES,
	CREDITS,
	EXAMPLE_QUESTIONS,
	LIMITATIONS,
	MCP_SERVER_URL,
	PRIVACY_NOTES,
	PROMPTS,
	TOOLS,
	USAGE_STEPS,
} from './ai-assistant.constants';
import { Component, OnDestroy } from '@angular/core';

const COPIED_FEEDBACK_MS = 2000;

@Component({
	selector: 'app-ai-assistant',
	templateUrl: './ai-assistant.component.html',
	styleUrls: ['./ai-assistant.component.scss'],
})
export class AiAssistantComponent implements OnDestroy {
	public readonly serverUrl = MCP_SERVER_URL;
	public readonly guides = CONNECTION_GUIDES;
	public readonly usageSteps = USAGE_STEPS;
	public readonly examples = EXAMPLE_QUESTIONS;
	public readonly prompts = PROMPTS;
	public readonly tools = TOOLS;
	public readonly limitations = LIMITATIONS;
	public readonly privacyNotes = PRIVACY_NOTES;
	public readonly credits = CREDITS;

	/** Key of the snippet copied last, for the "copiado" feedback. */
	public copiedKey: string | null = null;
	private resetTimer?: ReturnType<typeof setTimeout>;

	public onCopied(key: string, isCopied: boolean): void {
		if (!isCopied) return;
		this.copiedKey = key;
		clearTimeout(this.resetTimer);
		this.resetTimer = setTimeout(() => (this.copiedKey = null), COPIED_FEEDBACK_MS);
	}

	public ngOnDestroy(): void {
		clearTimeout(this.resetTimer);
	}
}
