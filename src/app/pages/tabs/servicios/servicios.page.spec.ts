import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServiciosPage } from './servicios.page';
import { DBService } from '../../../services/db.service';
import { ToastController } from '@ionic/angular';

describe('ServiciosPage', () => {
  let component: ServiciosPage;
  let fixture: ComponentFixture<ServiciosPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiciosPage],
      providers: [
        { provide: DBService, useValue: {} },
        { provide: ToastController, useValue: {} }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(ServiciosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});