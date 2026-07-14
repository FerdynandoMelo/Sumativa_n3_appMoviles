import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomePage } from './home.page';
import { DBService } from '../../services/db.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HomePage],
      providers: [{ provide: DBService, useValue: {} }]
    }).compileComponents();
    
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});