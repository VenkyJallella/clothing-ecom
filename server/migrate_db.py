import sqlite3

def migrate():
    try:
        conn = sqlite3.connect("database.db")
        cursor = conn.cursor()
        
        # Check if column exists
        cursor.execute("PRAGMA table_info(product)")
        columns = [info[1] for info in cursor.fetchall()]
        
        if "stock_status" not in columns:
            print("Adding stock_status column...")
            cursor.execute("ALTER TABLE product ADD COLUMN stock_status VARCHAR DEFAULT 'In Stock'")
            conn.commit()
            print("Migration successful.")
        else:
            print("Column stock_status already exists.")
            
        conn.close()
    except Exception as e:
        print(f"Migration failed: {e}")

if __name__ == "__main__":
    migrate()
