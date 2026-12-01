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
  selector: 'app-driver-layout',
  imports: [RouterOutlet, SideMenu, HeaderContent],
  templateUrl: './driver-layout.html',
  styleUrl: './driver-layout.css',
})
export class DriverLayout {
  sidebarOptions = signal([
    { link: '/driver/home', label: 'nav.home', icon: 'home' },
    { link: '/driver/students', label: 'nav.students', icon: 'group' },
    { link: '/driver/routes', label: 'nav.routes', icon: 'alt_route' },
    { link: '/driver/vehicles', label: 'nav.vehicles', icon: 'directions_bus' },
    { link: '/driver/notifications', label: 'nav.notifications', icon: 'notifications' },
    { link: '/driver/plans', label: 'nav.subscriptions', icon: 'payment' },
    { link: '/driver/configuration', label: 'nav.configuration', icon: 'settings' },
  ]);
}
