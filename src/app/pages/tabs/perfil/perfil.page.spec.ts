import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PerfilPage } from './perfil.page';
import { DBService } from '../../../services/db.service';
import { NavController, ToastController } from '@ionic/angular';

describe('PerfilPage', () => {
  let component: PerfilPage;
  let fixture: ComponentFixture<PerfilPage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PerfilPage],
      providers: [
        { provide: DBService, useValue: {} },
        { provide: NavController, useValue: {} },
        { provide: ToastController, useValue: {} }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(PerfilPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});