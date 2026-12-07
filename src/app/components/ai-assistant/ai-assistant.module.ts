import { AiAssistantComponent } from './ai-assistant.component';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TibiaSectionComponent } from '../../../../../../shared-components/tibia-section/tibia-section.component';

@NgModule({
	declarations: [AiAssistantComponent],
	imports: [
		CommonModule,
		ClipboardModule,
		MatButtonModule,
		MatCardModule,
		MatIconModule,
		TibiaSectionComponent,
		RouterModule.forChild([{ path: '', component: AiAssistantComponent }]),
	],
})
export class AiAssistantModule {}
