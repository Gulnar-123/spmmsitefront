import { Routes } from '@angular/router';
import { GuestlayoutComponent } from './layout/guestlayout/guestlayout.component';
import { HomeComponent } from './guest/home/home.component';
import { CoursesComponent } from './guest/courses/courses.component';
import { LoginComponent } from './guest/login/login.component';
import { SignupComponent } from './guest/signup/signup.component';
import { TestimonialComponent } from './guest/testimonial/testimonial.component';
import { UpcomingbatchesComponent } from './guest/upcomingbatches/upcomingbatches.component';
import { UserlayoutComponent } from './layout/userlayout/userlayout.component';
import { UhomeComponent } from './user/uhome/uhome.component';
import { UcoursesComponent } from './user/ucourses/ucourses.component';
import { AdmissionComponent } from './user/admission/admission.component';
import { ContactusComponent } from './user/contactus/contactus.component';
import { FeedbackComponent } from './user/feedback/feedback.component';
import { MycoursesComponent } from './user/mycourses/mycourses.component';
import { UsupcomingComponent } from './user/usupcoming/usupcoming.component';
import { AdminlayoutComponent } from './layout/adminlayout/adminlayout.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { MngadmissionComponent } from './admin/mngadmission/mngadmission.component';
import { MngcoursesComponent } from './admin/mngcourses/mngcourses.component';
import { MngenqiriesComponent } from './admin/mngenqiries/mngenqiries.component';
import { MngfeedbackComponent } from './admin/mngfeedback/mngfeedback.component';
import { MngupcomingComponent } from './admin/mngupcoming/mngupcoming.component';

export const routes: Routes = [
    {
        path: "",
        component: GuestlayoutComponent,
        children: [
            { path: '', component: HomeComponent },
            { path: 'courses', component: CoursesComponent },
            { path: 'login', component: LoginComponent },
            { path: 'signup', component: SignupComponent },
            { path: 'test', component: TestimonialComponent },
            { path: 'upcoming', component: UpcomingbatchesComponent },
        ]
    },
    {
        path:"user",
        component:UserlayoutComponent,
        children:[
             { path: '', component:UhomeComponent},
            { path: 'ucourses', component:UcoursesComponent},
            { path: 'admission', component:AdmissionComponent },
            { path: 'contact', component: ContactusComponent },
            { path: 'feedback', component:FeedbackComponent },
            { path: 'mycourses', component: MycoursesComponent },
               { path: 'upupcoming', component: UsupcomingComponent },
        ]
    },
    {
        path:'admin',
        component:AdminlayoutComponent,
        children:[
            {path:'',component:DashboardComponent},
            {path:'mngadmission',component:MngadmissionComponent},
            {path:'mngcourses',component:MngcoursesComponent},
            {path:'mngenq',component:MngenqiriesComponent},
            {path:'mngfeedback',component:MngfeedbackComponent},
            {path:'mngupcoming',component:MngupcomingComponent},
        ]
    }
];
