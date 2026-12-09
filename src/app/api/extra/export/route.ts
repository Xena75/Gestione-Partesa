import { NextRequest, NextResponse } from 'next/server';
import ExcelJS from 'exceljs';
import { verifyAdminAccess, verifyUserAccess } from '@/lib/auth';
import { getCadHocDetailedTrips, listTrips, type ExtraTripFilters } from '@/lib/data-extra';

function tripStatusLabel(r: { archived?: number | boolean; is_extra?: number | boolean }) {
  if (r.archived) return r.is_extra ? 'Incassato' : 'Archiviato';
  return r.is_extra ? 'Da incassare' : 'Servizio/costo';
}

async function excelTableResponse(opts: {
  sheetName: string;
  tableName: string;
  filename: string;
  columns: { name: string; width: number }[];
  rows: (string | number)[][];
}) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(opts.sheetName);
  opts.columns.forEach((c, i) => {
    sheet.getColumn(i + 1).width = c.width;
  });

  sheet.addTable({
    name: opts.tableName,
    ref: 'A1',
    headerRow: true,
    totalsRow: false,
    style: {
      theme: 'TableStyleMedium2',
      showRowStripes: true,
    },
    columns: opts.columns.map((c) => ({ name: c.name, filterButton: true })),
    rows: opts.rows.length ? opts.rows : [opts.columns.map(() => '')],
  });
  sheet.views = [{ state: 'frozen', ySplit: 1 }];

  const buffer = Buffer.from(await workbook.xlsx.writeBuffer());
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${opts.filename}"`,
    },
  });
}

export async function GET(request: NextRequest) {
  const auth = await verifyUserAccess(request);
  if (!auth.success || !auth.user) {
    return NextResponse.json({ success: false, error: auth.message || 'Non autenticato' }, { status: 401 });
  }

  try {
    const sp = new URL(request.url).searchParams;
    const exportType = sp.get('type') || 'cadhoc';
    const today = new Date().toISOString().slice(0, 10);

    if (exportType === 'totale') {
      const admin = await verifyAdminAccess(request);
      if (!admin.success) {
        return NextResponse.json({ success: false, error: admin.message || 'Solo admin' }, { status: 403 });
      }

      const filters: ExtraTripFilters = {
        dataDa: sp.get('dataDa') || undefined,
        dataA: sp.get('dataA') || undefined,
        archived: (sp.get('archived') as ExtraTripFilters['archived']) || 'all',
        isExtra: (sp.get('isExtra') as ExtraTripFilters['isExtra']) || 'all',
        amountPresence: (sp.get('amountPresence') as ExtraTripFilters['amountPresence']) || 'all',
        hasCadHoc: (sp.get('hasCadHoc') as ExtraTripFilters['hasCadHoc']) || 'all',
        search: sp.get('search') || undefined,
        beneficiaryId: sp.get('beneficiaryId') || undefined,
        sortBy: (sp.get('sortBy') as ExtraTripFilters['sortBy']) || 'trip_date',
        sortOrder: sp.get('sortOrder') === 'ASC' ? 'ASC' : 'DESC',
        page: 1,
        pageSize: 10000,
      };

      const result = await listTrips(filters);
      const columns = [
        { name: 'Data', width: 12 },
        { name: 'Viaggio', width: 15 },
        { name: 'Ordine/DDT', width: 15 },
        { name: 'Note servizio', width: 30 },
        { name: 'Colli', width: 8 },
        { name: 'Vettore', width: 20 },
        { name: 'Extra', width: 8 },
        { name: 'Importo', width: 12 },
        { name: 'Importo Cad-hoc', width: 14 },
        { name: 'Importo Terzisti', width: 14 },
        { name: 'Beneficiario', width: 25 },
        { name: 'Note fatturazione', width: 25 },
        { name: 'Stato', width: 15 },
      ];
      const rows = result.rows.map((r: any) => [
        r.trip_date ? new Date(r.trip_date).toLocaleDateString('it-IT') : '',
        r.trip_number || '',
        r.order_ref || '',
        r.service_notes || '',
        r.packages != null ? Math.round(Number(r.packages)) : '',
        r.carrier_description || '',
        r.is_extra ? 'Sì' : 'No',
        r.client_amount != null ? Number(r.client_amount) : '',
        Number(r.cad_amount) > 0 ? Number(r.cad_amount) : '',
        Number(r.sub_amount) > 0 ? Number(r.sub_amount) : '',
        r.payee_names || '',
        r.billing_notes || '',
        tripStatusLabel(r),
      ]);

      return excelTableResponse({
        sheetName: 'Export totale',
        tableName: 'ExtraTotale',
        filename: `extra-totale-${today}.xlsx`,
        columns,
        rows,
      });
    }

    if (exportType === 'trips') {
      const filters: ExtraTripFilters = {
        dataDa: sp.get('dataDa') || undefined,
        dataA: sp.get('dataA') || undefined,
        archived: (sp.get('archived') as ExtraTripFilters['archived']) || 'all',
        isExtra: (sp.get('isExtra') as ExtraTripFilters['isExtra']) || 'all',
        amountPresence: (sp.get('amountPresence') as ExtraTripFilters['amountPresence']) || 'all',
        hasCadHoc: (sp.get('hasCadHoc') as ExtraTripFilters['hasCadHoc']) || 'all',
        search: sp.get('search') || undefined,
        beneficiaryId: sp.get('beneficiaryId') || undefined,
        sortBy: (sp.get('sortBy') as ExtraTripFilters['sortBy']) || 'trip_date',
        sortOrder: sp.get('sortOrder') === 'ASC' ? 'ASC' : 'DESC',
        page: 1,
        pageSize: 10000,
      };

      const result = await listTrips(filters);
      const columns = [
        { name: 'Data', width: 12 },
        { name: 'Viaggio', width: 15 },
        { name: 'Ordine/DDT', width: 15 },
        { name: 'Vettore', width: 20 },
        { name: 'Colli', width: 8 },
        { name: 'Note servizio', width: 30 },
        { name: 'Extra', width: 8 },
        { name: 'Importo', width: 12 },
        { name: 'Note fatturazione', width: 25 },
        { name: 'Stato', width: 15 },
      ];
      const rows = result.rows.map((r: any) => [
        r.trip_date ? new Date(r.trip_date).toLocaleDateString('it-IT') : '',
        r.trip_number || '',
        r.order_ref || '',
        r.carrier_description || '',
        r.packages != null ? Math.round(Number(r.packages)) : '',
        r.service_notes || '',
        r.is_extra ? 'Sì' : 'No',
        r.client_amount != null ? Number(r.client_amount) : '',
        r.billing_notes || '',
        tripStatusLabel(r),
      ]);

      return excelTableResponse({
        sheetName: 'Extra Viaggi',
        tableName: 'ExtraViaggi',
        filename: `extra-viaggi-${today}.xlsx`,
        columns,
        rows,
      });
    }

    const filters: ExtraTripFilters = {
      dataDa: sp.get('dataDa') || undefined,
      dataA: sp.get('dataA') || undefined,
      archived: (sp.get('archived') as ExtraTripFilters['archived']) || 'all',
      search: sp.get('search') || undefined,
      beneficiaryId: sp.get('beneficiaryId') || undefined,
      sortBy: (sp.get('sortBy') as ExtraTripFilters['sortBy']) || 'trip_date',
      sortOrder: sp.get('sortOrder') === 'ASC' ? 'ASC' : 'DESC',
    };

    const detailRows = await getCadHocDetailedTrips(filters);
    const columns = [
      { name: 'Data', width: 12 },
      { name: 'Viaggio', width: 15 },
      { name: 'Beneficiario', width: 25 },
      { name: 'Blocchetto', width: 15 },
      { name: 'Numero Buoni', width: 12 },
      { name: '€/Buono', width: 10 },
      { name: 'Importo Cad-hoc', width: 14 },
    ];
    const rows = detailRows.map((r: any) => [
      r.trip_date ? new Date(r.trip_date).toLocaleDateString('it-IT') : '',
      r.trip_number || '',
      r.beneficiary_name || '',
      r.booklet_ref || '',
      r.vouchers_count != null ? Number(r.vouchers_count) : '',
      r.voucher_unit_value != null ? Number(r.voucher_unit_value) : '',
      r.cad_amount != null ? Number(r.cad_amount) : '',
    ]);

    return excelTableResponse({
      sheetName: 'Dettaglio Cad-hoc',
      tableName: 'ExtraCadHoc',
      filename: `extra-cadhoc-dettaglio-${today}.xlsx`,
      columns,
      rows,
    });
  } catch (error) {
    console.error('GET /api/extra/export:', error);
    return NextResponse.json({ success: false, error: 'Errore nell\'esportazione' }, { status: 500 });
  }
}
