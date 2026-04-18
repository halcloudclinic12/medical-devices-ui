import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { CalloutComponent } from '@coreui/angular';

@Component({
  selector: 'app-docs-callout',
  templateUrl: './docs-callout.component.html',
  styleUrls: ['./docs-callout.component.scss'],
  standalone: true,
  imports: [CalloutComponent, NgTemplateOutlet]
})
export class DocsCalloutComponent {
}
