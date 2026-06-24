export interface Document {
  id: string
  client_id: string
  deal_id?: string
  type: string
  name: string
  file_url: string
  file_size_kb: number
  signed: boolean
  signed_at?: string
  uploaded_by: string
  expiry_date?: string
  notes?: string
  created_at: string
}

export const MOCK_DOCUMENTS: Document[] = [
  { id: 'doc1', client_id: 'c1', deal_id: 'd1', type: 'policy_schedule', name: 'POL-D1A00001 Policy Schedule.pdf', file_url: '/mock/docs/pol-d1.pdf', file_size_kb: 342, signed: true, signed_at: '2025-03-01T12:00:00Z', uploaded_by: 'u3', created_at: '2025-02-28T10:00:00Z' },
  { id: 'doc2', client_id: 'c1', type: 'kyc_passport', name: 'Robert Ashby - Passport.pdf', file_url: '/mock/docs/kyc-c1.pdf', file_size_kb: 892, signed: false, uploaded_by: 'u3', expiry_date: '2029-04-15', created_at: '2024-01-15T10:00:00Z' },
  { id: 'doc3', client_id: 'c2', deal_id: 'd2', type: 'policy_schedule', name: 'POL-D2B00002 Commercial Property Schedule.pdf', file_url: '/mock/docs/pol-d2.pdf', file_size_kb: 512, signed: true, signed_at: '2024-11-15T10:00:00Z', uploaded_by: 'u4', created_at: '2024-11-14T10:00:00Z' },
  { id: 'doc4', client_id: 'c2', type: 'kyc_company_reg', name: 'Meridian Group - Company Registration.pdf', file_url: '/mock/docs/kyc-c2.pdf', file_size_kb: 234, signed: false, uploaded_by: 'u4', created_at: '2024-01-22T10:00:00Z' },
  { id: 'doc5', client_id: 'c3', type: 'quote', name: 'Diana Holloway - Health Quote v2.pdf', file_url: '/mock/docs/quote-c3.pdf', file_size_kb: 128, signed: false, uploaded_by: 'u3', created_at: '2026-06-22T11:00:00Z' },
  { id: 'doc6', client_id: 'c4', deal_id: 'd4', type: 'underwriting_form', name: 'Marine Cargo Risk Assessment.pdf', file_url: '/mock/docs/uw-c4.pdf', file_size_kb: 445, signed: false, uploaded_by: 'u6', created_at: '2026-05-15T10:00:00Z' },
  { id: 'doc7', client_id: 'c5', deal_id: 'd5', type: 'policy_schedule', name: 'POL-D5E00005 Term Life Schedule.pdf', file_url: '/mock/docs/pol-d5.pdf', file_size_kb: 298, signed: true, signed_at: '2025-08-10T10:00:00Z', uploaded_by: 'u3', created_at: '2025-08-09T10:00:00Z' },
  { id: 'doc8', client_id: 'c6', deal_id: 'd6', type: 'policy_schedule', name: 'POL-D6F00006 Group Health Schedule.pdf', file_url: '/mock/docs/pol-d6.pdf', file_size_kb: 678, signed: true, signed_at: '2025-07-05T10:00:00Z', uploaded_by: 'u4', created_at: '2025-07-04T10:00:00Z' },
  { id: 'doc9', client_id: 'c8', deal_id: 'd8', type: 'claim_form', name: 'Claim CMR-2026-NSTAR01 - Initial Report.pdf', file_url: '/mock/docs/claim-c8.pdf', file_size_kb: 215, signed: true, signed_at: '2026-04-10T10:00:00Z', uploaded_by: 'u3', created_at: '2026-04-10T10:00:00Z' },
  { id: 'doc10', client_id: 'c8', deal_id: 'd8', type: 'adjuster_report', name: 'Third-Party Adjuster Report - NorthStar.pdf', file_url: '/mock/docs/adj-c8.pdf', file_size_kb: 1240, signed: false, uploaded_by: 'u5', created_at: '2026-06-15T10:00:00Z' },
  { id: 'doc11', client_id: 'c12', deal_id: 'd12', type: 'underwriting_form', name: 'CyberGuard Questionnaire v1.pdf', file_url: '/mock/docs/uw-c12.pdf', file_size_kb: 334, signed: false, uploaded_by: 'u4', created_at: '2026-06-21T09:00:00Z' },
  { id: 'doc12', client_id: 'c13', type: 'kyc_passport', name: 'Henry Whitmore - Passport (EXPIRED).pdf', file_url: '/mock/docs/kyc-c13.pdf', file_size_kb: 744, signed: false, uploaded_by: 'u6', expiry_date: '2025-12-01', created_at: '2024-05-25T10:00:00Z', notes: 'KYC EXPIRED - renewal required' },
  { id: 'doc13', client_id: 'c14', deal_id: 'd14', type: 'policy_schedule', name: 'POL-D14N0014 Import/Export Bond.pdf', file_url: '/mock/docs/pol-d14.pdf', file_size_kb: 521, signed: true, signed_at: '2025-10-15T10:00:00Z', uploaded_by: 'u3', created_at: '2025-10-14T10:00:00Z' },
  { id: 'doc14', client_id: 'c16', deal_id: 'd16', type: 'policy_schedule', name: 'POL-D16P0016 D&O Schedule.pdf', file_url: '/mock/docs/pol-d16.pdf', file_size_kb: 892, signed: true, signed_at: '2025-01-15T10:00:00Z', uploaded_by: 'u6', created_at: '2025-01-14T10:00:00Z' },
  { id: 'doc15', client_id: 'c18', deal_id: 'd18', type: 'settlement_agreement', name: 'Claim Settlement Agreement - UrbanCore.pdf', file_url: '/mock/docs/settle-c18.pdf', file_size_kb: 312, signed: true, signed_at: '2026-06-10T10:00:00Z', uploaded_by: 'u4', created_at: '2026-06-09T10:00:00Z' },
  { id: 'doc16', client_id: 'c20', deal_id: 'd20', type: 'renewal_notice', name: 'Medical Malpractice Renewal Notice 2026.pdf', file_url: '/mock/docs/renew-c20.pdf', file_size_kb: 198, signed: false, uploaded_by: 'u3', created_at: '2026-06-01T10:00:00Z' },
  { id: 'doc17', client_id: 'c22', deal_id: 'd22', type: 'underwriting_form', name: 'Aviation Hull - Maintenance Records.pdf', file_url: '/mock/docs/uw-c22.pdf', file_size_kb: 2341, signed: false, uploaded_by: 'u6', created_at: '2026-06-09T13:00:00Z' },
  { id: 'doc18', client_id: 'c24', deal_id: 'd24', type: 'claim_form', name: 'Claim CMR-2026-0114 - Storm Damage.pdf', file_url: '/mock/docs/claim-c24.pdf', file_size_kb: 445, signed: true, signed_at: '2026-06-14T12:00:00Z', uploaded_by: 'u4', created_at: '2026-06-14T10:00:00Z' },
  { id: 'doc19', client_id: 'c11', type: 'kyc_passport', name: 'Alicia Morales - Passport.pdf', file_url: '/mock/docs/kyc-c11.pdf', file_size_kb: 812, signed: false, uploaded_by: 'u3', expiry_date: '2030-08-22', created_at: '2024-05-02T10:00:00Z' },
  { id: 'doc20', client_id: 'c23', deal_id: 'd23', type: 'policy_schedule', name: 'POL-D23W0023 Key Person Schedule.pdf', file_url: '/mock/docs/pol-d23.pdf', file_size_kb: 356, signed: true, signed_at: '2025-12-20T10:00:00Z', uploaded_by: 'u3', created_at: '2025-12-19T10:00:00Z' },
]
