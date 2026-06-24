import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Upload, FileText, Check, Clock } from 'lucide-react'
import { DataTable, type ColumnDef } from '@/components/shared/DataTable'
import { StatusBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { useToast } from '@/components/shared/Toast'
import { documentService } from '@/services/documentService'
import type { Document } from '@/mocks'
import { MOCK_CLIENTS } from '@/mocks'
import { formatDate } from '@/lib/formatters'

const DOC_TYPES = ['policy_schedule', 'kyc_passport', 'kyc_company_reg', 'quote', 'underwriting_form', 'claim_form', 'adjuster_report', 'settlement_agreement', 'renewal_notice']

export function DocumentsPage() {
  const [typeFilter, setTypeFilter] = useState('')
  const [signedFilter, setSignedFilter] = useState('')
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploading, setUploading] = useState(false)
  const toast = useToast()
  const qc = useQueryClient()

  const { data: docs = [], isLoading } = useQuery({
    queryKey: ['documents', typeFilter, signedFilter],
    queryFn: () => documentService.getAll({
      type: typeFilter || undefined,
      signed: signedFilter === '' ? undefined : signedFilter === 'true',
    }),
  })

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setUploading(true)
    try {
      await documentService.upload({
        client_id: 'c1',
        type: 'policy_schedule',
        name: 'New Document.pdf',
        file_url: '/mock/new.pdf',
        file_size_kb: 245,
        signed: false,
        uploaded_by: 'u3',
      })
      toast.success('Document uploaded', 'The document is now available in the library.')
      qc.invalidateQueries({ queryKey: ['documents'] })
      setUploadOpen(false)
    } catch {
      toast.error('Upload failed', 'Check your file and try again.')
    } finally {
      setUploading(false)
    }
  }

  const columns: ColumnDef<Document, unknown>[] = [
    {
      accessorKey: 'name',
      header: 'Document',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <FileText size={14} className="text-[#CBD2D9] flex-shrink-0" />
          <div>
            <p className="text-[13px] font-medium text-[#0B1F3A]">{row.original.name}</p>
            <p className="text-[11px] text-[#64748B] capitalize">{row.original.type.replace(/_/g, ' ')}</p>
          </div>
        </div>
      ),
    },
    {
      id: 'client',
      header: 'Client',
      size: 160,
      cell: ({ row }) => {
        const client = MOCK_CLIENTS.find(c => c.id === row.original.client_id)
        return <span className="text-[13px] text-[#64748B]">{client?.name ?? '—'}</span>
      },
    },
    {
      accessorKey: 'signed',
      header: 'Signature',
      size: 130,
      cell: ({ getValue, row }) => {
        const signed = getValue() as boolean
        return (
          <div className="flex items-center gap-2">
            {signed ? (
              <div className="flex items-center gap-1 text-[#1F8A5F]">
                <Check size={13} />
                <span className="text-[11px] font-medium">Signed</span>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-[#64748B]">
                <Clock size={13} />
                <span className="text-[11px]">Awaiting</span>
              </div>
            )}
          </div>
        )
      },
    },
    {
      accessorKey: 'file_size_kb',
      header: 'Size',
      size: 80,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{getValue() as number} KB</span>,
    },
    {
      accessorKey: 'expiry_date',
      header: 'Expiry',
      size: 110,
      cell: ({ getValue }) => {
        const d = getValue() as string | undefined
        if (!d) return <span className="text-[#CBD2D9]">—</span>
        const expired = new Date(d) < new Date()
        return <span className={`text-[12px] font-mono ${expired ? 'text-[#D65A4A] font-medium' : 'text-[#64748B]'}`}>{formatDate(d)}</span>
      },
    },
    {
      accessorKey: 'created_at',
      header: 'Uploaded',
      size: 110,
      cell: ({ getValue }) => <span className="text-[12px] font-mono text-[#64748B]">{formatDate(getValue() as string)}</span>,
    },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-[22px] font-semibold text-[#0B1F3A]">Documents</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{docs.length} document{docs.length !== 1 ? 's' : ''} in the library</p>
        </div>
        <button
          onClick={() => setUploadOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white text-[13px] font-medium rounded-[6px] transition-colors"
        >
          <Upload size={14} />
          Upload document
        </button>
      </div>

      <div className="bg-white rounded-[6px] shadow-[0_1px_3px_rgba(11,31,58,0.06)] p-5">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All types</option>
            {DOC_TYPES.map(t => <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>)}
          </select>
          <select
            value={signedFilter}
            onChange={(e) => setSignedFilter(e.target.value)}
            className="px-3 py-2 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white text-[#64748B]"
          >
            <option value="">All signature statuses</option>
            <option value="true">Signed</option>
            <option value="false">Awaiting signature</option>
          </select>
        </div>

        <DataTable
          data={docs}
          columns={columns}
          loading={isLoading}
          emptyTitle="No documents found"
          emptyDescription="Documents will appear here once uploaded. Use the filter to narrow your search."
        />
      </div>

      {/* Upload modal */}
      {uploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-[#0B1F3A]/40" onClick={() => setUploadOpen(false)} />
          <div className="relative bg-white rounded-[8px] shadow-[0_8px_32px_rgba(11,31,58,0.18)] w-full max-w-md mx-4 p-6">
            <h2 className="text-[16px] font-semibold text-[#0B1F3A] mb-4">Upload document</h2>
            <form onSubmit={handleUpload} className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#11202E] mb-1">Document type</label>
                <select className="w-full px-3 py-2.5 text-[13px] border border-[#DDE1E7] rounded-[6px] focus:outline-none focus:border-[#C9A227] bg-white">
                  {DOC_TYPES.map(t => <option key={t} value={t}>{t.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#11202E] mb-1">File</label>
                <div className="border-2 border-dashed border-[#DDE1E7] rounded-[6px] p-8 text-center hover:border-[#C9A227] transition-colors cursor-pointer">
                  <Upload size={20} className="mx-auto mb-2 text-[#CBD2D9]" />
                  <p className="text-[13px] text-[#64748B]">Click to select or drag and drop</p>
                  <p className="text-[11px] text-[#CBD2D9] mt-1">PDF, DOCX, JPG up to 20MB</p>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setUploadOpen(false)} className="px-4 py-2 text-[13px] text-[#64748B] border border-[#DDE1E7] rounded-[6px] hover:bg-[#F3F5F7] transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={uploading} className="px-4 py-2 text-[13px] font-medium bg-[#0B1F3A] hover:bg-[#1F3A5F] text-white rounded-[6px] transition-colors disabled:opacity-60 flex items-center gap-2">
                  {uploading && <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />}
                  {uploading ? 'Uploading…' : 'Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
