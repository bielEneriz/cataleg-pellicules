import { Routes } from '@angular/router';
import { CatalegPageComponent } from './pages/cataleg-page/cataleg-page.component';
import { PreferitsPanelComponent } from './components/preferits-panel/preferits-panel.component';

export const routes: Routes = [
  { path: '', component: CatalegPageComponent },
  { path: 'preferits', component: PreferitsPanelComponent },
  { path: '**', redirectTo: '' }
];
