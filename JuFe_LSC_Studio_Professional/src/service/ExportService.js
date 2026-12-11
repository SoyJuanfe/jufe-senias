export class ExportService {
  download(filename, content, type="text/plain;charset=utf-8"){
    const blob=new Blob([content],{type}), url=URL.createObjectURL(blob), a=document.createElement("a");
    a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
  }
  historyCSV(sessions){
    const quote=v=>`"${String(v??"").replaceAll('"','""')}"`;
    return ["Texto,Fecha,Secuencia",...sessions.map(s=>[quote(s.text),quote(s.createdAt),quote((s.tokens||[]).join(" "))].join(","))].join("\n");
  }
}
