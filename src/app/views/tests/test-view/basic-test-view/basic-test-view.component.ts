import { CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { ColComponent, RowComponent } from '@coreui/angular';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

import { ConstantsService } from '../../../../services/constants.service';

@Component({
  selector: 'basic-test-view',
  standalone: true,
  imports: [CommonModule, ColComponent, RowComponent, IconDirective],
  templateUrl: './basic-test-view.component.html',
  styleUrl: './basic-test-view.component.scss'
})
export class BasicTestViewComponent implements OnChanges {
  @Input() test: any;

  constructor(public constants: ConstantsService) {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['test']) {
      this.test = changes['test'].currentValue;
    }
  }
}
