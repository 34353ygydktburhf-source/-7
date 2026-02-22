import os
import re

footer_template = """    <footer class="footer" style="padding: 6rem 5% 3rem; background: #fff; border-top: 1px solid #eee; margin-top: 5rem; position: relative; overflow: hidden;">
        <div class="footer-decoration" style="position: absolute; top: 0; left: 0; width: 100%; height: 5px; background: linear-gradient(90deg, var(--primary), var(--accent), var(--secondary));"></div>
        
        <div class="footer-content"
            style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 4rem; margin-bottom: 4rem; direction: rtl; text-align: right; position: relative; z-index: 2;">
            
            <div class="footer-brand">
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
                    <div class="organic-frame" style="width: 60px; height: 60px; background: var(--primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                        <i class="fas fa-crown"></i>
                    </div>
                    <h3 style="color: var(--primary); margin: 0; font-size: 2.2rem; font-weight: 900;">أكاديمية إياد</h3>
                </div>
                <p style="color: #666; font-size: 1.2rem; line-height: 1.8; max-width: 400px;">بوابة إياد السحرية للتعلم والمرح. حيث تتحول الأحلام إلى مهارات واللعب إلى تفوق.</p>
                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <a href="#" class="box-lift" style="width: 45px; height: 45px; border-radius: 12px; background: #f0f7ff; color: #007bff; display: flex; align-items: center; justify-content: center; text-decoration: none;"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="box-lift" style="width: 45px; height: 45px; border-radius: 12px; background: #fff0f0; color: #ff0000; display: flex; align-items: center; justify-content: center; text-decoration: none;"><i class="fab fa-youtube"></i></a>
                </div>
            </div>

            <div class="footer-nav-groups" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <div>
                    <h4 style="margin-bottom: 2rem; font-size: 1.3rem; color: #333; position: relative; padding-right: 1.5rem;">
                        <span style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); width: 8px; height: 8px; background: var(--accent); border-radius: 50%;"></span>
                        استكشف
                    </h4>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin-bottom: 1.2rem;"><a href="index.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">الرئيسية</a></li>
                        <li style="margin-bottom: 1.2rem;"><a href="subjects.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">المواد الدراسية</a></li>
                        <li style="margin-bottom: 1.2rem;"><a href="games.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">مدينة الألعاب</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style="margin-bottom: 2rem; font-size: 1.3rem; color: #333; position: relative; padding-right: 1.5rem;">
                        <span style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); width: 8px; height: 8px; background: var(--secondary); border-radius: 50%;"></span>
                        الإنجازات
                    </h4>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin-bottom: 1.2rem;"><a href="achievements.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">قاعة الأبطال</a></li>
                        <li style="margin-bottom: 1.2rem;"><a href="shop.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">متجر الكنوز</a></li>
                        <li style="margin-bottom: 1.2rem;"><a href="profile.html" class="interactive-footer-link" style="color: #555; text-decoration: none; font-weight: 600;">ملف البطل</a></li>
                    </ul>
                </div>
            </div>

            <div class="developer-showcase">
                <div class="developer-card-premium" style="background: #f8fbff; border-radius: 40px; padding: 2.5rem; border: 2px solid #eef5ff; box-shadow: 0 20px 50px rgba(0, 123, 255, 0.05); position: relative;">
                    <div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%);">
                        <img src="assets/img/abdullah.jpg" class="developer-portrait organic-frame" style="width: 100px; height: 100px; border: 5px solid white; box-shadow: 0 10px 25px rgba(0,0,0,0.1);" alt="عبد الله مصطفى">
                    </div>
                    <div style="margin-top: 60px; text-align: center;">
                        <p class="dedication-text" style="color: #888; font-size: 0.9rem; margin-bottom: 0.5rem; font-weight: 700;">المصمم والمطور للموقع بالكامل</p>
                        <h4 class="developer-name" style="font-size: 1.8rem; margin-bottom: 1rem;">عبد الله مصطفى</h4>
                        <div style="display: flex; justify-content: center; gap: 0.8rem; flex-wrap: wrap;">
                            <a href="https://wa.me/201063006506" class="box-lift" style="display: flex; align-items: center; gap: 0.5rem; background: #25D366; color: white; padding: 8px 15px; border-radius: 12px; text-decoration: none; font-size: 0.9rem; font-weight: 700;">
                                <i class="fab fa-whatsapp"></i> تواصل معي
                            </a>
                            <a href="#" class="box-lift" style="display: flex; align-items: center; gap: 0.5rem; background: #fff; color: #555; padding: 8px 15px; border-radius: 12px; text-decoration: none; font-size: 0.9rem; font-weight: 700; border: 1px solid #eee;">
                                <i class="fas fa-external-link-alt"></i> أعمالي
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="footer-bottom" style="text-align: center; padding-top: 3rem; border-top: 1px solid #f0f0f0; position: relative; z-index: 2;">
            <p style="color: #aaa; font-size: 1rem; font-weight: 600;">&copy; ٢٠٢٦ جميع الحقوق محفوظة - البطل إياد مصطفى صابر ✨</p>
        </div>
        
        <div style="position: absolute; bottom: -50px; left: -50px; width: 200px; height: 200px; background: var(--primary); opacity: 0.03; border-radius: 50%;"></div>
        <div style="position: absolute; top: -50px; right: -50px; width: 150px; height: 150px; background: var(--accent); opacity: 0.03; border-radius: 50%;"></div>
    </footer>"""

html_files = [
    'index.html', 'subjects.html', 'games.html', 'achievements.html', 
    'shop.html', 'arabic.html', 'math.html', 'science.html', 
    'english.html', 'islamic.html', 'social.html', 'profile.html'
]

project_dir = 'd:/New folder/project'

for filename in html_files:
    filepath = os.path.join(project_dir, filename)
    if not os.path.exists(filepath):
        print(f"Skipping {filename} (not found)")
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace anything between <footer and </footer>
    new_content = re.sub(r'<footer.*?</footer>', footer_template, content, flags=re.DOTALL)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"Updated {filename}")
