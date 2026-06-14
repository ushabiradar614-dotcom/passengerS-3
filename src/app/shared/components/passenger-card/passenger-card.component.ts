import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipassenger } from '../../model/passenger';
import { SnackbarService } from '../../services/snackBar.service';
import { PassengerService } from '../../services/passenger.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {

 @Input() passobj !: Ipassenger
isInEditMode : boolean =  false
@ViewChild('fullname') fullname !: ElementRef
  constructor(private passervice : PassengerService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    console.log(this.passobj);
  }

  onUpdate(){
  this.passobj.fullname = this.fullname.nativeElement.value
  this.passervice.updatepassenger(this.passobj)
  .subscribe({
    next :data => {
      this.snackbar.opensnackbar(data.msg)
      this.isInEditMode = false

    },
    error : err =>{
      this.snackbar.opensnackbar(err.msg)
    }
  })
  }

  onRemove(){
    this.passervice.onRemovepassenger(this.passobj.id)
    .subscribe({
      next : data => {
        this.snackbar.opensnackbar(data.msg)
        this.isInEditMode = false
      },
      error : err =>{
        this.snackbar.opensnackbar(err.msg)
      }
    })
  }

}
