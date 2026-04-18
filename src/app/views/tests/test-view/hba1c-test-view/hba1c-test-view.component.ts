import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { ColComponent, RowComponent } from '@coreui/angular';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'hba1c-test-view',
  standalone: true,
  imports: [CommonModule, ColComponent, RowComponent, RouterLink, IconDirective],
  templateUrl: './hba1c-test-view.component.html',
  styleUrl: './hba1c-test-view.component.scss'
})
export class Hba1cTestViewComponent implements OnChanges {
  @Input() test: any;

  constructor(public constants: ConstantsService) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['test']) {
      this.test = changes['test'].currentValue;
    }
  }
}
