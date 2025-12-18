import os

def export_project(output_file="PROYECTO_COMPLETO.txt"):
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) # Assuming script is in backend/scripts
    
    # If script is run from root, adjust
    if os.path.basename(os.getcwd()) == "PaginaAfiliados":
        base_dir = os.getcwd()

    print(f"Exporting from: {base_dir}")
    
    skip_dirs = {
        'venv', 'node_modules', '.next', '.git', '__pycache__', '.pytest_cache', 
        'dist', 'build', '.vscode', '.idea', 'brain', 'artifacts'
    }
    
    skip_files = {
        'package-lock.json', 'yarn.lock', '.DS_Store', 'Thumbs.db', 'PROYECTO_COMPLETO.txt', 
        'database.db', 'poetry.lock', 'pnpm-lock.yaml'
    }

    skip_extensions = {
        '.pyc', '.ico', '.png', '.jpg', '.jpeg', '.svg', '.woff', '.woff2', '.ttf', '.eot', '.db', '.sqlite'
    }

    with open(output_file, 'w', encoding='utf-8') as outfile:
        outfile.write(f"PROJECT EXPORT: {os.path.basename(base_dir)}\n")
        outfile.write("="*50 + "\n\n")

        for root, dirs, files in os.walk(base_dir):
            # Modify dirs in-place to skip ignored directories
            dirs[:] = [d for d in dirs if d not in skip_dirs]
            
            for file in files:
                if file in skip_files:
                    continue
                
                _, ext = os.path.splitext(file)
                if ext in skip_extensions:
                    continue

                file_path = os.path.join(root, file)
                rel_path = os.path.relpath(file_path, base_dir)
                
                try:
                    with open(file_path, 'r', encoding='utf-8') as infile:
                        content = infile.read()
                        
                    outfile.write(f"--- FILE: {rel_path} ---\n")
                    outfile.write(content)
                    outfile.write("\n\n" + "-"*30 + "\n\n")
                except Exception as e:
                    print(f"Skipping binary or unreadable file: {rel_path} ({e})")

    print(f"Export complete: {output_file}")

if __name__ == "__main__":
    # Ensure we write to the root of the project: D:\RODO\Proyectos\PaginaAfiliados
    # script is in backend/scripts/ (2 levels deep)
    
    # Correct root path calculation
    current_dir = os.path.dirname(os.path.abspath(__file__)) # .../backend/scripts
    backend_dir = os.path.dirname(current_dir) # .../backend
    root_dir = os.path.dirname(backend_dir) # .../PaginaAfiliados
    
    output_path = os.path.join(root_dir, "PROYECTO_COMPLETO.txt")
    export_project(output_path)
