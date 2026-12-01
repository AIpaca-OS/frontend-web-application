import { AlertingStore } from '../../../../alerting/application/alerting-store';
import { AlertingApi } from '../../../../alerting/infrastructure/alerting-api';
import { RouteTripStore } from '../../../../route-trip-planning/application/route-trip.store';
import { ProfilesRelationshipStore } from '../../../../profiles-relationship-management/application/profiles-relationship-management-store';
import { VehicleCredentialStore } from '../../../../vehicle-credential-management/application/vehicle-credential.store';
import { SubscriptionsAndBillingStore } from '../../../../subscriptions-and-billing/application/subscriptions-and-billing.store';
import { IncidentsStore } from '../../../../incident/application/incidents-store';
import { Component, signal } from '@angular/core';
import { SideMenu } from '../side-menu/side-menu';
import { HeaderContent } from '../header-content/header-content';
import { RouterOutlet } from '@angular/router';

@Component({
  providers: [AlertingStore, AlertingApi, RouteTripStore, ProfilesRelationshipStore, VehicleCredentialStore, SubscriptionsAndBillingStore, IncidentsStore],
  selector: 'app-tutor-layout',
  imports: [RouterOutlet, SideMenu, HeaderContent],
  templateUrl: './tutor-layout.html',
  styleUrl: './tutor-layout.css',
})
export class TutorLayout {
  sidebarOptions = signal([
    { link: '/tutor/home', label: 'nav.home', icon: 'home' },
    { link: '/tutor/current-trip', label: 'nav.trip', icon: 'route' },
    
    { link: '/tutor/notifications', label: 'nav.notifications', icon: 'notifications' },
    { link: '/tutor/students', label: 'nav.students', icon: 'person' },
    
    { link: '/tutor/configuration', label: 'nav.configuration', icon: 'settings' },
  ]);
}
