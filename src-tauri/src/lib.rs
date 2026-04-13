// Tauri entry point — kept thin on purpose. All UI logic lives in the
// Next.js frontend; the Rust side only boots the webview and registers
// the plugins we actually use.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_notification::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
