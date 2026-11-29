import React from 'react';
import AccordionGallery from './AccordionGallery';

const MODULE_ITEMS = [
  {
    code: 'AMS',
    image: '/assets/images/ams-card.png',
    label: 'Academic Management System',
    description: 'Manage academics, attendance, timetables, and student records in one place.',
    subtitle: 'AMS · VOLUMES 01 – 04',
    targetBook: 0,
    link: '#module-shelf-3d',
    alt: 'Academic Management System'
  },
  {
    code: 'RMS',
    image: '/assets/images/rms-card.png',
    label: 'Receipt Management System',
    description: 'Track fees, issue receipts, and keep every school payment organized.',
    subtitle: 'RMS · VOLUMES 05 – 07',
    targetBook: 4,
    link: '#module-shelf-3d',
    alt: 'Receipt Management System'
  },
  {
    code: 'VMS',
    image: '/assets/images/vms-card.png',
    label: 'Visitor Management System',
    description: 'Register visitors, manage check-ins, and help keep campus entry secure.',
    subtitle: 'VMS · VOLUMES 08 – 10',
    targetBook: 7,
    link: '#module-shelf-3d',
    alt: 'Visitor Management System'
  },
  {
    code: 'TMS',
    image: '/assets/images/tms-card.png',
    label: 'Transport Management System',
    description: 'Manage routes and track school transport to keep families informed.',
    subtitle: 'TMS · VOLUMES 11 – 12',
    targetBook: 10,
    link: '#module-shelf-3d',
    alt: 'Transport Management System'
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
