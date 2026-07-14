import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { NavController } from '@ionic/angular';
import { DBService } from './services/db.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [
        { provide: NavController, useValue: {} },
        { provide: DBService, useValue: {} }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});