import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HikeCardComponent } from './hike-card.component';
import { GetHikesUseCase } from '../../../application/usescases/hikes/getHikes.usecases';
import { HIKE_REPOSITORY_TOKEN } from '../../../domain/repositories/hike.repository';

describe('HikeCardComponent', () => {
  let component: HikeCardComponent;
  let fixture: ComponentFixture<HikeCardComponent>;

  const mockHikeRepository = {
    getAllHikes: jasmine.createSpy('getAllHikes').and.returnValue(Promise.resolve([]))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HikeCardComponent],
      providers: [
        GetHikesUseCase,
        { provide: HIKE_REPOSITORY_TOKEN, useValue: mockHikeRepository }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HikeCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
