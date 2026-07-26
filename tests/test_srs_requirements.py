import pytest
import time
import subprocess
import os
from playwright.sync_api import Page, expect

BASE_URL = "http://localhost:9999"

@pytest.fixture(scope="module", autouse=True)
def server():
    """테스트 실행 전 9999 포트로 웹 서버를 띄우고 종료 후 닫는 Pytest 피스처"""
    web_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    proc = subprocess.Popen(
        ["python3", "-m", "http.server", "9999"],
        cwd=web_dir,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )
    time.sleep(1)
    yield proc
    proc.terminate()

def test_tc01_responsive_viewports(page: Page):
    """TC-01: 375px, 768px, 1024px 브레이크포인트 가로 스크롤 없음 검증"""
    for width in [375, 768, 1024]:
        page.set_viewport_size({"width": width, "height": 800})
        page.goto(BASE_URL)
        scroll_width = page.evaluate("document.documentElement.scrollWidth")
        client_width = page.evaluate("document.documentElement.clientWidth")
        assert scroll_width <= client_width, f"Width {width}px에서 가로 스크롤 발생! ({scroll_width} > {client_width})"

def test_tc02_mobile_hamburger_toggle(page: Page):
    """TC-02: 375px 모바일 뷰포트에서 햄버거 메뉴 2회 클릭 토글 검증"""
    page.set_viewport_size({"width": 375, "height": 800})
    page.goto(BASE_URL)
    
    hamburger = page.locator("#hamburger-btn")
    nav_menu = page.locator(".nav-menu")

    # 1회 클릭: 메뉴 표시
    hamburger.click()
    expect(nav_menu).to_have_class("nav-menu active")
    expect(hamburger).to_have_attribute("aria-expanded", "true")

    # 2회 클릭: 메뉴 숨김
    hamburger.click()
    expect(nav_menu).to_have_class("nav-menu")
    expect(hamburger).to_have_attribute("aria-expanded", "false")

def test_tc03_navigation_anchor_scroll(page: Page):
    """TC-03: 네비게이션 앵커 클릭 시 해당 섹션으로 부드러운 스크롤 이동 검증"""
    page.goto(BASE_URL)

    # 1. CSS scroll-behavior: smooth 속성 직접 검증
    scroll_behavior = page.evaluate("getComputedStyle(document.documentElement).scrollBehavior")
    assert scroll_behavior == "smooth", f"HTML element의 scroll-behavior가 'smooth'가 아닙니다: {scroll_behavior}"

    # 2. 앵커 링크 클릭
    about_link = page.locator("a[href='#about']").first
    about_link.click()

    # 3. 부드러운 애니메이션 진행 중 (0.05초) 중간 스크롤 위치 검증 (순간이동 방지 검증)
    time.sleep(0.05)
    mid_scroll = page.evaluate("window.scrollY")

    # 4. 애니메이션 완료 후 최종 목적지 스크롤 위치 검증
    time.sleep(0.5)
    final_scroll = page.evaluate("window.scrollY")

    assert final_scroll > 0, "앵커 클릭 후 스크롤이 이동하지 않음"
    assert 0 < mid_scroll < final_scroll, f"부드러운 스크롤 애니메이션 대신 순간이동 감지됨! (mid={mid_scroll}, final={final_scroll})"

def test_tc04_scroll_top_button(page: Page):
    """TC-04: 300px 이상 스크롤 시 탑 버튼 노출 및 클릭 시 최상단 이동 검증"""
    page.goto(BASE_URL)
    scroll_btn = page.locator("#scrollTopBtn")
    expect(scroll_btn).not_to_have_class("scroll-top-btn show")

    page.evaluate("window.scrollTo(0, 500)")
    time.sleep(0.3)
    expect(scroll_btn).to_have_class("scroll-top-btn show")

    scroll_btn.click()
    time.sleep(0.5)
    scroll_y_after = page.evaluate("window.scrollY")
    assert scroll_y_after == 0, f"최상단 이동 실패 (scrollY={scroll_y_after})"

def test_tc05_navigation_scrolled_class(page: Page):
    """TC-05: 60px 이상 스크롤 시 네비게이션 scrolled 클래스 추가 검증"""
    page.goto(BASE_URL)
    nav = page.locator(".nav")
    expect(nav).not_to_have_class("nav scrolled")

    page.evaluate("window.scrollTo(0, 100)")
    time.sleep(0.3)
    expect(nav).to_have_class("nav scrolled")

def test_tc06_dark_mode_persistence(page: Page):
    """TC-06: 다크 모드 토글 및 새로고침 후 localStorage 영속화 검증"""
    page.goto(BASE_URL)
    theme_btn = page.locator("#theme-toggle")
    html = page.locator("html")

    theme_btn.click()
    toggled_theme = html.get_attribute("data-theme")

    page.reload()
    reloaded_theme = html.get_attribute("data-theme")
    assert reloaded_theme == toggled_theme, "새로고침 후 테마가 유지되지 않음"

def test_tc07_github_api_success(page: Page):
    """TC-07: 정상 네트워크에서 GitHub API 호출 성공 및 레포지토리 카드 렌더링 검증"""
    page.goto(BASE_URL)
    page.locator("#init-load-btn").click()
    page.wait_for_selector(".project-card", timeout=10000)
    cards = page.locator(".project-card")
    assert cards.count() > 0, "프로젝트 카드가 렌더링되지 않음"

def test_tc08_github_api_error_403(page: Page):
    """TC-08: GitHub API 403 레이트 리밋 에러 시 에러 메시지 및 재시도 버튼 노출 검증"""
    page.goto(BASE_URL)
    page.route("https://api.github.com/users/**", lambda r: r.fulfill(status=403, body='{"message": "rate limit"}'))
    
    page.locator("#init-load-btn").click()
    page.wait_for_selector(".error-container .error-message", timeout=5000)
    error_msg = page.locator(".error-container .error-message").text_content()
    assert "한도" in error_msg or "오류" in error_msg or "초과" in error_msg
    expect(page.locator("#retry-btn")).to_be_visible()

def test_tc09_github_api_retry_click(page: Page):
    """TC-09: 에러 상태에서 재시도 버튼 클릭 시 복구 렌더링 검증"""
    page.goto(BASE_URL)
    page.route("https://api.github.com/users/**", lambda r: r.fulfill(status=403, body='{"message": "rate limit"}'))
    page.locator("#init-load-btn").click()
    page.wait_for_selector("#retry-btn", timeout=5000)

    # 네트워크 복구
    page.unroute("https://api.github.com/users/**")
    page.locator("#retry-btn").click()

    page.wait_for_selector(".project-card", timeout=10000)
    assert page.locator(".project-card").count() > 0

def test_tc10_github_api_empty_repos(page: Page):
    """TC-10: 레포지토리가 0개인 계정 호출 시 빈 상태 안내 문구 노출 검증"""
    page.goto(BASE_URL)
    page.route("https://api.github.com/users/**", lambda r: r.fulfill(status=200, body='[]'))
    
    page.locator("#init-load-btn").click()
    page.wait_for_selector(".empty-text", timeout=5000)
    empty_msg = page.locator(".empty-text").text_content()
    assert "없습니다" in empty_msg or "empty" in empty_msg.lower()

def test_tc11_form_empty_validation(page: Page):
    """TC-11: Contact Form 필수값 미입력 제출 차단 및 필드 에러 표시 검증"""
    page.goto(BASE_URL)
    page.locator("#contactForm button[type='submit']").click()
    
    expect(page.locator("#nameError")).to_be_visible()
    expect(page.locator("#emailError")).to_be_visible()
    expect(page.locator("#messageError")).to_be_visible()

def test_tc12_form_invalid_email_validation(page: Page):
    """TC-12: Contact Form 잘못된 이메일 형식 입력 시 이메일 에러 표시 검증"""
    page.goto(BASE_URL)
    page.fill("#name", "홍길동")
    page.fill("#email", "invalid-email@")
    page.fill("#message", "안녕하세요.")

    page.locator("#contactForm button[type='submit']").click()
    email_err = page.locator("#emailError")
    expect(email_err).to_be_visible()
    assert "형식" in email_err.text_content() or "이메일" in email_err.text_content()

def test_tc13_form_valid_submission(page: Page):
    """TC-13: Contact Form 유효한 값 제출 시 성공 메시지 노출 및 폼 리셋 검증"""
    page.goto(BASE_URL)
    page.route("https://formspree.io/f/**", lambda r: r.fulfill(status=200, body='{"ok": true}'))

    page.fill("#name", "홍길동")
    page.fill("#email", "hong@example.com")
    page.fill("#message", "포트폴리오가 훌륭합니다.")

    page.locator("#contactForm button[type='submit']").click()
    success_msg = page.locator("#successMessage")
    expect(success_msg).to_be_visible()
    assert page.locator("#name").input_value() == ""

def test_tc14_intersection_observer_animation(page: Page):
    """TC-14: 스크롤 진입 시 Intersection Observer (.reveal.active) 클래스 추가 검증"""
    page.goto(BASE_URL)
    contact_section = page.locator("#contact.reveal")
    expect(contact_section).not_to_have_class("reveal active")

    contact_section.scroll_into_view_if_needed()
    time.sleep(0.5)
    expect(contact_section).to_have_class("reveal active")
