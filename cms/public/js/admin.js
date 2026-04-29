document.addEventListener('DOMContentLoaded', () => {
    const viewList = document.getElementById('view-list');
    const viewEdit = document.getElementById('view-edit');
    const pageList = document.getElementById('page-list');
    const btnBack = document.getElementById('btn-back');
    const btnSave = document.getElementById('btn-save');
    const btnBuild = document.getElementById('btn-build');
    const jsonEditor = document.getElementById('json-editor');
    const editTitle = document.getElementById('edit-title');
    const toast = document.getElementById('toast');
    const viewLeads = document.getElementById('view-leads');
    const navItems = document.querySelectorAll('.nav-item');
    const leadsTableBody = document.querySelector('#leads-table tbody');
    const btnExportExcel = document.getElementById('btn-export-excel');

    let currentPageId = null;

    // Sidebar Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            const target = item.dataset.target;
            viewList.style.display = target === 'view-list' ? 'block' : 'none';
            viewEdit.style.display = 'none';
            viewLeads.style.display = target === 'view-leads' ? 'block' : 'none';
            
            if (target === 'view-leads') {
                loadLeads();
            } else if (target === 'view-list') {
                loadPages();
            }
        });
    });

    // Load pages
    async function loadPages() {
        try {
            const res = await fetch('/api/pages');
            const pages = await res.json();
            
            pageList.innerHTML = '';
            if (pages.length === 0) {
                pageList.innerHTML = '<p>Không tìm thấy trang nào.</p>';
                return;
            }

            pages.forEach(page => {
                const item = document.createElement('div');
                item.className = 'page-item';
                item.innerHTML = `
                    <h4>${page.title}</h4>
                    <p><i class="fa fa-folder-open"></i> ${page.id}</p>
                `;
                item.addEventListener('click', () => editPage(page.id, page.title));
                pageList.appendChild(item);
            });
        } catch (error) {
            console.error(error);
            pageList.innerHTML = '<p style="color:red">Lỗi tải danh sách trang.</p>';
        }
    }

    // Edit page
    async function editPage(id, title) {
        try {
            const res = await fetch(`/api/pages/${encodeURIComponent(id)}`);
            const data = await res.json();
            
            currentPageId = id;
            editTitle.textContent = `Chỉnh sửa: ${title}`;
            jsonEditor.value = JSON.stringify(data, null, 4);
            
            viewList.style.display = 'none';
            viewEdit.style.display = 'block';
        } catch (error) {
            console.error(error);
            showToast('Lỗi tải dữ liệu trang', true);
        }
    }

    // Save page
    btnSave.addEventListener('click', async () => {
        if (!currentPageId) return;
        
        try {
            const dataToSave = JSON.parse(jsonEditor.value);
            
            const res = await fetch(`/api/pages/${encodeURIComponent(currentPageId)}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataToSave)
            });
            
            const result = await res.json();
            if (result.success) {
                showToast('Đã lưu thành công!');
            } else {
                showToast('Lỗi khi lưu!', true);
            }
        } catch (e) {
            showToast('Lỗi định dạng JSON!', true);
        }
    });

    // Back to list
    btnBack.addEventListener('click', () => {
        viewEdit.style.display = 'none';
        viewList.style.display = 'block';
        currentPageId = null;
    });

    // Trigger build
    btnBuild.addEventListener('click', async () => {
        btnBuild.disabled = true;
        btnBuild.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Đang xuất bản...';
        
        try {
            const res = await fetch('/api/build', { method: 'POST' });
            const result = await res.json();
            
            if (result.success) {
                showToast('Xuất bản thành công!');
            } else {
                showToast('Lỗi xuất bản: ' + result.error, true);
            }
        } catch (error) {
            showToast('Lỗi kết nối tới máy chủ', true);
        } finally {
            btnBuild.disabled = false;
            btnBuild.innerHTML = '<i class="fa fa-rocket"></i> Xuất bản (Build)';
        }
    });

    // Toast notification
    function showToast(message, isError = false) {
        toast.textContent = message;
        toast.style.background = isError ? 'var(--danger)' : 'var(--success)';
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Load Leads
    async function loadLeads() {
        try {
            leadsTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Đang tải...</td></tr>';
            const res = await fetch('/api/leads');
            const leads = await res.json();
            
            leadsTableBody.innerHTML = '';
            if (leads.length === 0) {
                leadsTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Chưa có dữ liệu.</td></tr>';
                return;
            }
            
            leads.forEach(lead => {
                const tr = document.createElement('tr');
                const date = new Date(lead.timestamp).toLocaleString('vi-VN');
                const source = [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(' / ') || 'Tự nhiên (Direct)';
                
                tr.innerHTML = `
                    <td style="border-bottom:1px solid #eee; padding:10px;">${lead.ho_ten || ''}</td>
                    <td style="border-bottom:1px solid #eee; padding:10px;">${lead.dien_thoai || ''}</td>
                    <td style="border-bottom:1px solid #eee; padding:10px;">${lead.email || ''}</td>
                    <td style="border-bottom:1px solid #eee; padding:10px;"><span class="badge" style="background:var(--color-primary); color:white;">${lead.nganh || ''}</span></td>
                    <td style="border-bottom:1px solid #eee; padding:10px;">${source}</td>
                    <td style="border-bottom:1px solid #eee; padding:10px;">${date}</td>
                `;
                leadsTableBody.appendChild(tr);
            });
        } catch (error) {
            console.error(error);
            leadsTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:red;">Lỗi tải dữ liệu.</td></tr>';
        }
    }

    // Export Excel (Simple CSV export)
    btnExportExcel?.addEventListener('click', () => {
        let csv = 'Họ Tên,Điện Thoại,Email,Ngành ĐK,Nguồn,Thời gian\\n';
        const rows = leadsTableBody.querySelectorAll('tr');
        rows.forEach(row => {
            const cols = row.querySelectorAll('td');
            if(cols.length > 1) {
                const rowData = Array.from(cols).map(c => `"${c.innerText}"`).join(',');
                csv += rowData + '\\n';
            }
        });
        
        const blob = new Blob(["\\uFEFF"+csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `leads_dla_${new Date().getTime()}.csv`;
        a.click();
    });

    // Initialize
    loadPages();
});
