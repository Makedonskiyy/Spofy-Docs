const keys=['Search docs','Navigation','Releases','Guides','Report an issue','On this page','Copy page','Edit on GitHub','Copy','Copied','Copy this text','No matching guides','Loading…','Search unavailable. Try again.','Skip to content']
const translations={
 de:['Dokumentation durchsuchen','Navigation','Versionen','Anleitungen','Fehler melden','Auf dieser Seite','Seite kopieren','Auf GitHub bearbeiten','Kopieren','Kopiert','Text kopieren','Keine Treffer','Laden…','Suche nicht verfügbar. Erneut versuchen.','Zum Inhalt'],
 es:['Buscar en las guías','Navegación','Versiones','Guías','Informar de un problema','En esta página','Copiar página','Editar en GitHub','Copiar','Copiado','Copia este texto','Sin resultados','Cargando…','Búsqueda no disponible. Inténtalo de nuevo.','Ir al contenido'],
 fr:['Rechercher','Navigation','Versions','Guides','Signaler un problème','Sur cette page','Copier la page','Modifier sur GitHub','Copier','Copié','Copiez ce texte','Aucun résultat','Chargement…','Recherche indisponible. Réessayez.','Aller au contenu'],
 it:['Cerca nelle guide','Navigazione','Versioni','Guide','Segnala un problema','In questa pagina','Copia pagina','Modifica su GitHub','Copia','Copiato','Copia questo testo','Nessun risultato','Caricamento…','Ricerca non disponibile. Riprova.','Vai al contenuto'],
 'pt-BR':['Pesquisar guias','Navegação','Versões','Guias','Informar um problema','Nesta página','Copiar página','Editar no GitHub','Copiar','Copiado','Copie este texto','Nenhum resultado','Carregando…','Pesquisa indisponível. Tente novamente.','Ir para o conteúdo'],
 tr:['Belgelerde ara','Gezinme','Sürümler','Kılavuzlar','Sorun bildir','Bu sayfada','Sayfayı kopyala','GitHub’da düzenle','Kopyala','Kopyalandı','Bu metni kopyalayın','Sonuç yok','Yükleniyor…','Arama kullanılamıyor. Tekrar deneyin.','İçeriğe geç'],
 'zh-CN':['搜索文档','导航','版本','指南','报告问题','本页目录','复制页面','在 GitHub 上编辑','复制','已复制','复制此文本','未找到相关指南','加载中…','搜索不可用，请重试。','跳至正文'],
 'zh-TW':['搜尋文件','導覽','版本','指南','回報問題','本頁目錄','複製頁面','在 GitHub 上編輯','複製','已複製','複製此文字','找不到相關指南','載入中…','搜尋暫時無法使用，請重試。','跳至內容']
}
export const translator=lang=>(source,ru)=>lang==='ru'?ru:translations[lang]?.[keys.indexOf(source)]??source
