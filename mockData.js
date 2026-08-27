// Mock challan data — 3 sample challans for the prototype
export const MOCK_CHALLANS = {
  'TS09EF1234': {
    challanId: 'TS09EF1234',
    vehicleNumber: 'TS 09 EF 1234',
    ownerName: 'Rajesh Kumar',
    vehicleType: 'Car (Sedan)',
    violation: 'Signal Jumping / Red Light Violation',
    location: 'Hitec City Junction, Madhapur, Hyderabad',
    dateTime: '2026-07-15T14:32:00',
    fineAmount: 1000,
    speed: null,
    speedLimit: null,
    issuingAuthority: 'Cyberabad Traffic Police',
    status: 'Unpaid',
    photoEvidence: './mock-images/challan-evidence-1.svg',
  },
  'MH12AB5678': {
    challanId: 'MH12AB5678',
    vehicleNumber: 'MH 12 AB 5678',
    ownerName: 'Priya Sharma',
    vehicleType: 'Car (SUV)',
    violation: 'Over Speeding (82 km/h in 60 km/h zone)',
    location: 'Mumbai–Pune Expressway, KM 34',
    dateTime: '2026-08-01T09:15:00',
    fineAmount: 2000,
    speed: 82,
    speedLimit: 60,
    issuingAuthority: 'Maharashtra Highway Police',
    status: 'Unpaid',
    photoEvidence: './mock-images/challan-evidence-2.svg',
  },
  'DL4CAF9012': {
    challanId: 'DL4CAF9012',
    vehicleNumber: 'DL 4C AF 9012',
    ownerName: 'Amit Verma',
    vehicleType: 'Two-Wheeler (Scooter)',
    violation: 'No Helmet — Rider and Pillion',
    location: 'Rajouri Garden, Ring Road, New Delhi',
    dateTime: '2026-06-20T17:45:00',
    fineAmount: 1500,
    speed: null,
    speedLimit: null,
    issuingAuthority: 'Delhi Traffic Police',
    status: 'Unpaid',
    photoEvidence: './mock-images/challan-evidence-3.svg',
  },
};

// Mock dispute statuses — 4 tracking IDs at different stages
export const MOCK_DISPUTE_STATUSES = {
  'DSP-2026-84213': {
    trackingId: 'DSP-2026-84213',
    challanId: 'TS09EF1234',
    filedDate: '2026-08-26',
    currentStage: 'submitted',
    daysSinceFiled: 1,
    stages: [
      { id: 'submitted', label: 'Dispute Submitted', date: '2026-08-26', status: 'completed', rawStatus: 'CASE_REGISTERED' },
      { id: 'under_review', label: 'Under Review', date: null, status: 'pending', rawStatus: null },
      { id: 'decision', label: 'Decision', date: null, status: 'pending', rawStatus: null },
    ],
    rawBureaucraticStatus: 'CASE_REGISTERED — Pending assignment to reviewing officer. Queue position: 142.',
    expectedResponseDays: 15,
    isDelayed: false,
  },
  'DSP-2026-55102': {
    trackingId: 'DSP-2026-55102',
    challanId: 'MH12AB5678',
    filedDate: '2026-08-20',
    currentStage: 'under_review',
    daysSinceFiled: 7,
    stages: [
      { id: 'submitted', label: 'Dispute Submitted', date: '2026-08-20', status: 'completed', rawStatus: 'CASE_REGISTERED' },
      { id: 'under_review', label: 'Under Review', date: '2026-08-23', status: 'current', rawStatus: 'REVIEW_IN_PROGRESS — OFFICER_ASSIGNED — DOC_VERIFICATION_PENDING' },
      { id: 'decision', label: 'Decision', date: null, status: 'pending', rawStatus: null },
    ],
    rawBureaucraticStatus: 'REVIEW_IN_PROGRESS — OFFICER_ASSIGNED (Ref: TO-4412-MH) — DOC_VERIFICATION_PENDING — Est. completion: 8 working days.',
    expectedResponseDays: 15,
    isDelayed: false,
  },
  'DSP-2026-33089': {
    trackingId: 'DSP-2026-33089',
    challanId: 'DL4CAF9012',
    filedDate: '2026-08-15',
    currentStage: 'forwarded',
    daysSinceFiled: 12,
    stages: [
      { id: 'submitted', label: 'Dispute Submitted', date: '2026-08-15', status: 'completed', rawStatus: 'CASE_REGISTERED' },
      { id: 'under_review', label: 'Under Review', date: '2026-08-18', status: 'completed', rawStatus: 'REVIEW_COMPLETE' },
      { id: 'forwarded', label: 'Forwarded to RTO', date: '2026-08-22', status: 'current', rawStatus: 'FORWARDED_RTO_JURISDICTION — CASE_TRANSFER_DL_WEST' },
      { id: 'decision', label: 'Decision', date: null, status: 'pending', rawStatus: null },
    ],
    rawBureaucraticStatus: 'FORWARDED_RTO_JURISDICTION — CASE_TRANSFER_DL_WEST — Awaiting RTO adjudication under MV Act Sec 200. Virtual hearing slot: TBD.',
    expectedResponseDays: 15,
    isDelayed: false,
  },
  'DSP-2026-10045': {
    trackingId: 'DSP-2026-10045',
    challanId: 'TS09EF1234',
    filedDate: '2026-08-09',
    currentStage: 'no_response',
    daysSinceFiled: 18,
    stages: [
      { id: 'submitted', label: 'Dispute Submitted', date: '2026-08-09', status: 'completed', rawStatus: 'CASE_REGISTERED' },
      { id: 'under_review', label: 'Under Review', date: '2026-08-12', status: 'completed', rawStatus: 'REVIEW_IN_PROGRESS' },
      { id: 'no_response', label: 'No Response (18 days)', date: null, status: 'delayed', rawStatus: 'STATUS_UNKNOWN — NO_UPDATE_SINCE_15D — AUTO_ESCALATION_ELIGIBLE' },
      { id: 'decision', label: 'Decision', date: null, status: 'pending', rawStatus: null },
    ],
    rawBureaucraticStatus: 'STATUS_UNKNOWN — NO_UPDATE_SINCE_15D — AUTO_ESCALATION_ELIGIBLE — Ref: ESCL-PEND-10045. Citizen may invoke Sec 200 MV Act virtual hearing or file RTI under RTI Act 2005 Sec 6.',
    expectedResponseDays: 15,
    isDelayed: true,
  },
};

// Dispute reason options (used on frontend and backend)
export const DISPUTE_REASONS = [
  { id: 'wrong_vehicle', label: 'This is not my vehicle in the photo / wrong number plate reading' },
  { id: 'vehicle_sold', label: 'I had already sold this vehicle before this date' },
  { id: 'already_paid', label: 'I have already paid this fine' },
  { id: 'duplicate', label: 'This challan is a duplicate of another one' },
  { id: 'wrong_location', label: 'I was not at this location at this time' },
  { id: 'other', label: 'Other reason' },
];

// Follow-up questions based on dispute reason
export const FOLLOW_UP_QUESTIONS = {
  wrong_vehicle: [
    { id: 'has_rc', question: 'Do you have your vehicle Registration Certificate (RC) handy?', type: 'yesno' },
    { id: 'photo_mismatch', question: 'Does the vehicle in the challan photo look different from your vehicle?', type: 'yesno' },
    { id: 'details', question: 'Can you briefly describe the difference (e.g., different color, different vehicle type)?', type: 'text' },
  ],
  vehicle_sold: [
    { id: 'has_sale_deed', question: 'Do you have the sale deed or transfer receipt?', type: 'yesno' },
    { id: 'rc_transferred', question: 'Was the RC (Registration Certificate) transferred to the buyer?', type: 'yesno' },
    { id: 'sale_date', question: 'Approximate date of sale (e.g., "March 2026")?', type: 'text' },
  ],
  already_paid: [
    { id: 'has_receipt', question: 'Do you have the payment receipt or transaction ID?', type: 'yesno' },
    { id: 'payment_mode', question: 'How did you pay? (e.g., Online portal, at counter, via app)', type: 'text' },
    { id: 'payment_date', question: 'Approximate date of payment?', type: 'text' },
  ],
  duplicate: [
    { id: 'has_other_challan', question: 'Do you have the other challan number that this is a duplicate of?', type: 'yesno' },
    { id: 'other_challan_number', question: 'If yes, what is the other challan number?', type: 'text' },
    { id: 'same_datetime', question: 'Are both challans for the same date, time, and location?', type: 'yesno' },
  ],
  wrong_location: [
    { id: 'has_proof', question: 'Do you have any proof of being elsewhere? (e.g., office attendance, ticket, GPS log)', type: 'yesno' },
    { id: 'actual_location', question: 'Where were you at the time of the alleged violation?', type: 'text' },
    { id: 'has_witnesses', question: 'Do you have witnesses who can confirm your location?', type: 'yesno' },
  ],
  other: [
    { id: 'reason_text', question: 'Please describe your reason for disputing this challan:', type: 'text' },
    { id: 'has_evidence', question: 'Do you have any evidence to support your claim?', type: 'yesno' },
  ],
};
