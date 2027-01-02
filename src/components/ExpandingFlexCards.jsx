import React from 'react';
import AccordionGallery from './AccordionGallery';

const MODULE_ITEMS = [
  {
    code: 'AMS',
    image: '/assets/images/ams-card.png',
    label: 'Academic Management System',
    description: 'Manage attendance, timetables, results, school events, and automated Voice Buddy parent & teacher reminders.',
    subtitle: 'AMS · VOLUMES 01 – 04',
    targetBook: 0,
    link: null,
    alt: 'Academic Management System'
  },
  {
    code: 'RMS',
    image: '/assets/images/rms-card.png',
    label: 'Receipt Management System',
    description: 'Online fee payment gateway, class-wise fee plans, discount approvals, and instant parent receipts.',
    subtitle: 'RMS · VOLUMES 05 – 07',
    targetBook: 4,
    link: null,
    alt: 'Receipt Management System'
  },
  {
    code: 'VMS',
    image: '/assets/images/vms-card.png',
    label: 'Visitor Management System',
    description: 'Visitor ID scanning, QR entry for invited guests, visitor logs, and branded Digital Event Passes.',
    subtitle: 'VMS · VOLUMES 08 – 10',
    targetBook: 7,
    link: null,
    alt: 'Visitor Management System'
  },
  {
    code: 'TMS',
    image: '/assets/images/tms-card.png',
    label: 'Transport Management System',
    description: 'Manage routes and track school transport to keep families informed.',
    subtitle: 'TMS · VOLUMES 11 – 12',
    targetBook: 10,
    link: null,
    alt: 'Transport Management System'
  },
  {
    code: 'SMS',
    image: '/assets/images/sms-card.jpg',
    label: 'Staff Management System',
    description: 'Face + GPS check-in, Face Gate Kiosk, Today\'s Cover, leave approvals, live tracking, and salary slips.',
    link: null,
    alt: 'Staff Management System'
  }
];

const ExpandingFlexCards = () => {
  return (
    <div style={{ width: '100%', maxWidth: '880px', margin: '0 auto' }}>
      <AccordionGallery
        items={MODULE_ITEMS}
        defaultIndex={0}
        expandRatio={0.58}
        showLabels={false}
        trigger="hover"
        clickToActivate="mobile"
        height={490}
        gap={14}
        radius={22}
        accentColor="#0061ec"
        overlayColor="transparent"
        grayscale={true}
        tilt={6}
        parallax={0.3}
        duration={0.6}
        ease="power3.out"
      />
    </div>
  );
};

export default ExpandingFlexCards;
