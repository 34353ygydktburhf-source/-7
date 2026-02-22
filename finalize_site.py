import os

def update_subjects():
    path = 'd:/New folder/project/subjects.html'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    art_card = """
                    <div class="subject-row">
                        <div class="subject-card box-lift" data-subject="art" onclick="window.location.href='art.html'">
                            <div class="subject-icon" style="background: #9b59b6; color: white;"><i class="fas fa-paint-brush"></i></div>
                            <div class="subject-info">
                                <h3>الفنون والإبداع</h3>
                                <p>أطلق العنان لخيالك وارسم لوحاتك الجميلة في عالم الألوان السحري.</p>
                                <div class="purpose-tag">الهدف: التعبير عن النفس وتنمية الخيال</div>
                            </div>
                        </div>
                        <div style="border-left: 4.5px solid #9b59b6;">
                            <h4 style="color: #9b59b6; font-size: 1.5rem; margin-bottom: 0.5rem;">الخطوة السادسة: الإبداع</h4>
                            <p>حول أفكارك إلى فن يبهر الجميع في مرسمنا الصغير.</p>
                        </div>
                    </div>
"""
    if 'data-subject="art"' not in content:
        # Insert before the closing div of journey-path
        new_content = content.replace('</div>\n\n                </div>\n            </section>', art_card + '                </div>\n            </section>')
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print("Art subject added to subjects.html")

def update_index_mastery():
    path = 'd:/New folder/project/index.html'
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    art_bar = """
                            <div class="skill-progress">
                                <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 4px;">
                                    <span><i class="fas fa-paint-brush" style="color: #9b59b6;"></i> فن وإبداع</span>
                                    <span id="art-mastery-val">٠٪</span>
                                </div>
                                <div style="height: 10px; background: #eee; border-radius: 5px; overflow: hidden;">
                                    <div id="art-bar-fill" style="width: 0%; height: 100%; background: #9b59b6; transition: width 1s;">
                                    </div>
                                </div>
                            </div>
"""
    if 'id="art-mastery-val"' not in content:
        # Insert after social-mastery-val parent div
        marker = 'id="social-bar-fill"'
        # Find the end of the social skill-progress div
        index = content.find(marker)
        if index != -1:
            end_of_div = content.find('</div>', content.find('</div>', content.find('</div>', index) + 1) + 1)
            new_content = content[:end_of_div+6] + art_bar + content[end_of_div+6:]
            with open(path, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print("Art mastery bar added to index.html")

update_subjects()
update_index_mastery()
