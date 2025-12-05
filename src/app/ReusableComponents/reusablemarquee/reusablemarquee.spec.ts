import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reusablemarquee } from './reusablemarquee';

describe('Reusablemarquee', () => {
  let component: Reusablemarquee;
  let fixture: ComponentFixture<Reusablemarquee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reusablemarquee]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reusablemarquee);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
