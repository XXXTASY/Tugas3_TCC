const apiUrl = 'https://backend-notes-100956722334.asia-southeast2.run.app/api/notes'; 

document.addEventListener('DOMContentLoaded', fetchNotes);

async function fetchNotes() {
    const response = await fetch(apiUrl);
    const notes = await response.json();
    const notesList = document.getElementById('notes-list');
    notesList.innerHTML = '';

    notes.forEach(note => {
        const date = new Date(note.tanggal_dibuat).toLocaleString('id-ID');
        notesList.innerHTML += `
            <div class="note-card">
                <h3>${note.judul}</h3>
                <p>${note.isi}</p>
                <small style="color: gray;">Dibuat: ${date}</small>
                <div class="note-actions">
                    <button class="btn-edit" onclick="editNote(${note.id}, '${note.judul.replace(/'/g, "\\'")}', '${note.isi.replace(/'/g, "\\'")}')">Edit</button>
                    <button class="btn-delete" onclick="deleteNote(${note.id})">Hapus</button>
                </div>
            </div>
        `;
    });
}

async function saveNote() {
    const id = document.getElementById('note-id').value;
    const judul = document.getElementById('judul').value;
    const isi = document.getElementById('isi').value;

    const method = id ? 'PUT' : 'POST';
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, isi })
    });

    document.getElementById('note-id').value = '';
    document.getElementById('judul').value = '';
    document.getElementById('isi').value = '';
    document.getElementById('save-btn').innerText = 'Simpan Catatan';
    fetchNotes();
}

function editNote(id, judul, isi) {
    document.getElementById('note-id').value = id;
    document.getElementById('judul').value = judul;
    document.getElementById('isi').value = isi;
    document.getElementById('save-btn').innerText = 'Update Catatan';
}

async function deleteNote(id) {
    if (confirm('Apakah kamu yakin ingin menghapus catatan ini?')) {
        await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        fetchNotes();
    }
}